import React, { Suspense } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RegistrationForm from '@/components/forms/RegistrationForm';

export const metadata = {
  title: 'Player Registration | Marina Football Club',
  description: 'Register your child for Marina Football Club youth development training programs and trial sessions.',
};

export default function RegistrationPage({
  searchParams,
}: {
  searchParams?: Promise<{ program?: string }>;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Header Hero */}
        <section className="py-12 bg-slate-900 border-b border-slate-800 text-center relative overflow-hidden mb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Season 2026/2027 Admissions
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 uppercase tracking-tight text-white">
              Player <span className="text-emerald-400">Registration</span>
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Complete the registration form below to book a trial session with our AIFF/AFC coaching staff.
            </p>
          </div>
        </section>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="text-center py-12 text-slate-400">Loading registration form...</div>}>
            <RegistrationFormWrapper searchParams={searchParams} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}

async function RegistrationFormWrapper({
  searchParams,
}: {
  searchParams?: Promise<{ program?: string }>;
}) {
  const params = await searchParams;
  const initialProgram = params?.program || '';

  return <RegistrationForm initialProgram={initialProgram} />;
}
