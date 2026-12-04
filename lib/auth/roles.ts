import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { portalClient } from '@/lib/portal/data';

export async function checkIsAdmin(email: string): Promise<boolean> {
  const defaultAdmins = ['admin@marinafootballclub.com', 'praveendbcs@gmail.com', 'praveeendbcs@gmail.com'];
  const normalizedEmail = email.toLowerCase();
  if (defaultAdmins.includes(normalizedEmail)) {
    return true;
  }
  const supabase = portalClient();
  if (!supabase) return false;
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('email')
      .eq('email', normalizedEmail)
      .maybeSingle();
    if (error) return false;
    return !!data;
  } catch {
    return false;
  }
}

export async function requireParent() {
  const { userId } = await auth.protect();
  const user = await currentUser();

  if (!user) {
    redirect('/parent/login');
  }

  const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses[0]?.emailAddress;
  const isAdmin = email ? await checkIsAdmin(email) : false;

  if (isAdmin) {
    redirect('/admin');
  }

  return { userId, firstName: user.firstName || 'Parent' };
}

export async function requireAdmin() {
  await auth.protect();
  const user = await currentUser();

  if (!user) {
    redirect('/admin/login?access=denied');
  }

  const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses[0]?.emailAddress;
  const isAdmin = email ? await checkIsAdmin(email) : false;

  if (!isAdmin) {
    redirect('/admin/login?access=denied');
  }

  return { firstName: user.firstName || 'Administrator' };
}

export async function isCurrentUserAdmin() {
  const user = await currentUser();
  if (!user) return false;
  const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses[0]?.emailAddress;
  return email ? checkIsAdmin(email) : false;
}

