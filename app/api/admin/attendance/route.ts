import { auth } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { isCurrentUserAdmin } from '@/lib/auth/roles';
import { portalClient } from '@/lib/portal/data';

export async function GET(request: NextRequest) {
  const { userId, isAuthenticated } = await auth();
  if (!isAuthenticated || !userId || !(await isCurrentUserAdmin())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const supabase = portalClient();
  if (!supabase) return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 });

  const date = request.nextUrl.searchParams.get('date');
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: 'Provide a valid date (YYYY-MM-DD).' }, { status: 400 });
  }

  try {
    const { data, error } = await supabase
      .from('attendance_records')
      .select('student_id, status')
      .eq('attendance_date', date);

    if (error) throw error;

    const records: Record<string, string> = {};
    for (const row of data || []) {
      records[row.student_id] = row.status;
    }

    return NextResponse.json({ records });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch attendance.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
