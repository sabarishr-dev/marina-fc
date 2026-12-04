import { SignUp } from '@clerk/nextjs';
import Link from 'next/link';

export default function ParentSignUpPage() {
  return <main className="min-h-screen bg-slate-950 px-4 py-16 text-white flex flex-col items-center"><Link href="/" className="text-sm font-bold text-emerald-400 mb-8">← Marina FC</Link><h1 className="text-3xl font-black mb-8">Create Parent Account</h1><SignUp forceRedirectUrl="/parent" signInUrl="/parent/login" /></main>;
}
