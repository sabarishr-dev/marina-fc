import React from 'react';
import Link from 'next/link';
import { ArrowRight, PhoneCall, Trophy } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-6 shadow-lg shadow-emerald-500/10">
          <Trophy className="w-8 h-8 stroke-[2]" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight max-w-3xl mx-auto leading-tight">
          Ready to Join the <span className="text-emerald-400">Marina FC</span> Journey?
        </h2>

        <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
          Join Marina Football Club and begin a structured pathway with match exposure, modern coaching methods, and strong student support.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/registration"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-extrabold bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
          >
            <span>Register Player Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold text-slate-200 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>General Enquiry</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
