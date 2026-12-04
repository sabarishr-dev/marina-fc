import { auth, currentUser } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { portalClient } from '@/lib/portal/data';
import { checkIsAdmin } from '@/lib/auth/roles';

const text = (value: unknown, limit = 200) =>
  String(value ?? '').replace(/<[^>]*>/g, '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, limit);
const dateVal = (value: unknown) =>
  /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? String(value) : '';

export async function POST(request: NextRequest) {
  const { userId, isAuthenticated } = await auth();
  if (!isAuthenticated || !userId) {
    return NextResponse.json({ error: 'Please sign in to register a player.' }, { status: 401 });
  }

  // Prevent admins from using this endpoint
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress || user?.emailAddresses[0]?.emailAddress;
  if (email && (await checkIsAdmin(email))) {
    return NextResponse.json({ error: 'Admin accounts should use the Staff Portal to add students.' }, { status: 403 });
  }

  const supabase = portalClient();
  if (!supabase) return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });

  const body = await request.json().catch(() => ({}));
  const full_name = text(body.fullName);
  const date_of_birth = dateVal(body.dateOfBirth);
  const program = text(body.program);

  if (full_name.length < 2 || !date_of_birth || program.length < 2) {
    return NextResponse.json({ error: 'Please provide a valid name, date of birth, and programme.' }, { status: 400 });
  }

  try {
    const { error } = await supabase.from('students').insert({
      full_name,
      date_of_birth,
      program,
      parent_clerk_user_id: userId,
    });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to register player.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
