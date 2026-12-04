import { createClient } from '@supabase/supabase-js';

export type Student = { id: string; full_name: string; program: string; date_of_birth: string };
export type Invoice = { id: string; student_id: string; billing_month: string; amount: number; due_date: string; status: 'paid' | 'due' | 'overdue'; paid_at: string | null };
export type AttendanceRecord = { id: string; student_id: string; attendance_date: string; status: 'present' | 'absent' | 'late' | 'excused' };
export type Achievement = { id: string; student_id: string; title: string; description: string | null; achieved_on: string };
export type Payment = { id: string; invoice_id: string; amount: number; payment_method: string; reference_number: string | null; received_on: string };

export type ParentPortalData = { configured: boolean; students: Student[]; invoices: Invoice[]; attendance: AttendanceRecord[]; achievements: Achievement[]; payments: Payment[] };

export function portalClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function getParentPortalData(parentClerkUserId: string): Promise<ParentPortalData> {
  const supabase = portalClient();
  if (!supabase) return { configured: false, students: [], invoices: [], attendance: [], achievements: [], payments: [] };

  const { data: students, error } = await supabase
    .from('students')
    .select('id, full_name, program, date_of_birth')
    .eq('parent_clerk_user_id', parentClerkUserId)
    .order('full_name');

  if (error || !students?.length) return { configured: true, students: [], invoices: [], attendance: [], achievements: [], payments: [] };
  const studentIds = students.map((student) => student.id);
  const [invoices, attendance, achievements] = await Promise.all([
    supabase.from('invoices').select('id, student_id, billing_month, amount, due_date, status, paid_at').in('student_id', studentIds).order('billing_month', { ascending: false }),
    supabase.from('attendance_records').select('id, student_id, attendance_date, status').in('student_id', studentIds).order('attendance_date', { ascending: false }).limit(30),
    supabase.from('achievements').select('id, student_id, title, description, achieved_on').in('student_id', studentIds).order('achieved_on', { ascending: false }),
  ]);

  const invoiceRows = (invoices.data || []) as Invoice[];
  const { data: payments } = invoiceRows.length
    ? await supabase.from('payments').select('id, invoice_id, amount, payment_method, reference_number, received_on').in('invoice_id', invoiceRows.map((invoice) => invoice.id)).order('received_on', { ascending: false })
    : { data: [] };
  return {
    configured: true,
    students: students as Student[],
    invoices: invoiceRows,
    attendance: (attendance.data || []) as AttendanceRecord[],
    achievements: (achievements.data || []) as Achievement[],
    payments: (payments || []) as Payment[],
  };
}

export async function getAdminOverview() {
  const supabase = portalClient();
  if (!supabase) return { configured: false, students: 0, overdueInvoices: 0, todayAttendance: 0 };
  const today = new Date().toISOString().slice(0, 10);
  const [students, overdueInvoices, todayAttendance] = await Promise.all([
    supabase.from('students').select('*', { count: 'exact', head: true }),
    supabase.from('invoices').select('*', { count: 'exact', head: true }).eq('status', 'overdue'),
    supabase.from('attendance_records').select('*', { count: 'exact', head: true }).eq('attendance_date', today).eq('status', 'present'),
  ]);
  return { configured: true, students: students.count || 0, overdueInvoices: overdueInvoices.count || 0, todayAttendance: todayAttendance.count || 0 };
}

export async function getAdminWorkspace() {
  try {
    const supabase = portalClient();
    if (!supabase) return { configured: false, students: [] as Student[], invoices: [] as Invoice[], error: 'Supabase credentials are not configured.' };
    const [students, invoices] = await Promise.all([
      supabase.from('students').select('id, full_name, program, date_of_birth, parent_clerk_user_id').order('full_name'),
      supabase.from('invoices').select('id, student_id, billing_month, amount, due_date, status, paid_at').order('billing_month', { ascending: false }),
    ]);
    if (students.error) throw new Error(students.error.message);
    if (invoices.error) throw new Error(invoices.error.message);
    return { configured: true, students: (students.data || []) as Student[], invoices: (invoices.data || []) as Invoice[] };
  } catch (error: any) {
    console.error('Error fetching admin workspace data:', error);
    return { configured: true, students: [] as Student[], invoices: [] as Invoice[], error: error?.message || 'A connection error occurred while retrieving data.' };
  }
}

export async function getAdmins() {
  const supabase = portalClient();
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('id, email, created_at')
      .order('email');
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

