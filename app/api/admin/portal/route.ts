import { auth } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { isCurrentUserAdmin } from '@/lib/auth/roles';
import { portalClient } from '@/lib/portal/data';

const text = (value: unknown, limit = 200) => String(value ?? '').replace(/<[^>]*>/g, '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, limit);
const date = (value: unknown) => /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? String(value) : '';
const validId = (value: unknown) => /^[0-9a-f-]{36}$/i.test(String(value));

export async function POST(request: NextRequest) {
  const { userId, isAuthenticated } = await auth();
  if (!isAuthenticated || !userId || !(await isCurrentUserAdmin())) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  const supabase = portalClient();
  if (!supabase) return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 });
  const body = await request.json().catch(() => ({}));

  try {
    if (body.action === 'student') {
      const full_name = text(body.fullName); const date_of_birth = date(body.dateOfBirth); const program = text(body.program); const parent_clerk_user_id = text(body.parentClerkUserId, 100);
      if (full_name.length < 2 || !date_of_birth || program.length < 2 || !parent_clerk_user_id.startsWith('user_')) throw new Error('Enter student details and a valid parent Clerk user ID.');
      const { error } = await supabase.from('students').insert({ full_name, date_of_birth, program, parent_clerk_user_id });
      if (error) throw error;
    } else if (body.action === 'attendance') {
      const attendance_date = date(body.attendanceDate);
      const rawEntries: unknown[] = Array.isArray(body.entries) ? body.entries : [];
      const entries = rawEntries.flatMap((entry) => {
        if (!entry || typeof entry !== 'object') return [];
        const record = entry as { studentId?: unknown; status?: unknown };
        if (!validId(record.studentId) || !['present', 'absent', 'late', 'excused'].includes(String(record.status))) return [];
        return [{ student_id: String(record.studentId), attendance_date, status: String(record.status) }];
      });
      if (!attendance_date || !entries.length) throw new Error('Choose a date and mark at least one student.');
      const { error } = await supabase.from('attendance_records').upsert(entries, { onConflict: 'student_id,attendance_date' });
      if (error) throw error;
    } else if (body.action === 'invoice') {
      const student_id = text(body.studentId); const billing_month = date(body.billingMonth); const due_date = date(body.dueDate); const amount = Number(body.amount);
      if (!validId(student_id) || !billing_month || !due_date || !Number.isFinite(amount) || amount <= 0) throw new Error('Enter valid invoice details.');
      const { error } = await supabase.from('invoices').insert({ student_id, billing_month, due_date, amount, status: 'due' });
      if (error) throw error;
    } else if (body.action === 'bulk_invoice') {
      const billing_month = date(body.billingMonth); const due_date = date(body.dueDate); const amount = Number(body.amount);
      if (!billing_month || !due_date || !Number.isFinite(amount) || amount <= 0) throw new Error('Enter valid billing details.');
      const rawIds: unknown[] = Array.isArray(body.studentIds) ? body.studentIds : [];
      const studentIds = rawIds.filter((id) => validId(id)).map((id) => String(id));
      if (!studentIds.length) throw new Error('Select at least one student.');
      const rows = studentIds.map((student_id) => ({ student_id, billing_month, due_date, amount, status: 'due' }));
      const { error } = await supabase.from('invoices').insert(rows);
      if (error) throw error;
    } else if (body.action === 'payment') {
      const invoice_id = text(body.invoiceId); const amount = Number(body.amount); const received_on = date(body.receivedOn); const payment_method = text(body.paymentMethod, 30); const reference_number = text(body.referenceNumber, 100) || null;
      if (!validId(invoice_id) || !received_on || !Number.isFinite(amount) || amount <= 0 || !['cash', 'upi', 'bank_transfer', 'card', 'other'].includes(payment_method)) throw new Error('Enter valid payment details.');
      const { data: invoice, error: invoiceError } = await supabase.from('invoices').select('id, amount, due_date').eq('id', invoice_id).single();
      if (invoiceError || !invoice) throw new Error('Invoice was not found.');
      const { error: paymentError } = await supabase.from('payments').insert({ invoice_id, amount, received_on, payment_method, reference_number, recorded_by_clerk_user_id: userId });
      if (paymentError) throw paymentError;
      const { data: payments, error: paymentsError } = await supabase.from('payments').select('amount').eq('invoice_id', invoice_id);
      if (paymentsError) throw paymentsError;
      const paid = (payments || []).reduce((total, payment) => total + Number(payment.amount), 0);
      const status = paid >= Number(invoice.amount) ? 'paid' : (new Date(invoice.due_date) < new Date() ? 'overdue' : 'due');
      const { error: updateError } = await supabase.from('invoices').update({ status, paid_at: status === 'paid' ? new Date().toISOString() : null }).eq('id', invoice_id);
      if (updateError) throw updateError;
    } else if (body.action === 'achievement') {
      const student_id = text(body.studentId); const title = text(body.title); const description = text(body.description, 500) || null; const achieved_on = date(body.achievedOn);
      if (!validId(student_id) || title.length < 2 || !achieved_on) throw new Error('Enter achievement details.');
      const { error } = await supabase.from('achievements').insert({ student_id, title, description, achieved_on });
      if (error) throw error;
    } else if (body.action === 'add_admin') {
      const email = text(body.email, 150).toLowerCase();
      if (!email || !email.includes('@')) throw new Error('Enter a valid email address.');
      const { error } = await supabase.from('admins').insert({ email });
      if (error) throw error;
    } else if (body.action === 'delete_admin') {
      const email = text(body.email, 150).toLowerCase();
      if (email === 'admin@marinafootballclub.com') throw new Error('Cannot delete the default admin account.');
      const { error } = await supabase.from('admins').delete().eq('email', email);
      if (error) throw error;
    } else if (body.action === 'delete_student') {
      const id = text(body.id);
      if (!validId(id)) throw new Error('Invalid student ID.');
      const { error } = await supabase.from('students').delete().eq('id', id);
      if (error) throw error;
    } else throw new Error('Unknown staff action.');

    return NextResponse.json({ success: true });
  } catch (error) {
    let message = 'Unable to save the record.';
    if (error && typeof error === 'object') {
      if ('message' in error && error.message) {
        message = String(error.message);
      } else if ('details' in error && error.details) {
        message = String(error.details);
      } else {
        message = JSON.stringify(error);
      }
    } else if (error instanceof Error) {
      message = error.message;
    }
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
