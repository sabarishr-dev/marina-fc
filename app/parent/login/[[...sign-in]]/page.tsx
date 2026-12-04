import { SignIn } from '@clerk/nextjs';
import { auth, currentUser } from '@clerk/nextjs/server';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { checkIsAdmin } from '@/lib/auth/roles';

export default async function ParentLoginPage() {
  const { userId } = await auth();
  if (userId) {
    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress || user?.emailAddresses[0]?.emailAddress;
    const isAdmin = email ? await checkIsAdmin(email) : false;
    if (isAdmin) {
      redirect('/admin');
    } else {
      redirect('/parent');
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white flex flex-col items-center">
      <Link href="/" className="text-sm font-bold text-emerald-400 mb-8">← Marina FC</Link>
      <h1 className="text-3xl font-black mb-2">Parent Portal</h1>
      <p className="text-slate-400 text-center mb-8">View your child’s attendance, billing, and achievements.</p>
      <SignIn path="/parent/login" routing="path" forceRedirectUrl="/parent" signUpUrl="/parent/sign-up" />
      <p className="mt-6 text-sm text-slate-400">New to Marina FC? <Link href="/parent/sign-up" className="text-emerald-400 font-bold">Create a parent account</Link>.</p>
    </main>
  );
}

