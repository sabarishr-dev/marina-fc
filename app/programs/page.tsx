import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';
import { CheckCircle2, ArrowRight, Calendar, Users } from 'lucide-react';

export const metadata = {
  title: 'Training Programs | Marina Football Club',
  description: 'Explore Marina Football Club age-specific youth training programs: Grassroots, Development, and Competitive pathways.',
};

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28">
        {/* Header Hero */}
        <section className="py-16 bg-slate-900 border-b border-slate-800 text-center relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Age-Based Curricula
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 uppercase tracking-tight text-white">
              Academy <span className="text-emerald-400">Programs</span>
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Every stage of a footballer development requires specific technical, physical, and cognitive focus. Explore our age-tailored programs.
            </p>
          </div>
        </section>

        {/* Detailed Program Cards */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {ACADEMY_PROGRAMS.map((program, idx) => (
              <div
                key={program.id}
                id={program.id}
                className={`rounded-3xl p-8 sm:p-10 border transition-all duration-300 ${
                  program.featured
                    ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-emerald-500/50 shadow-2xl shadow-emerald-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {program.ageGroup}
                      </span>
                      {program.badgeText && (
                        <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                          {program.badgeText}
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-black text-white">{program.title}</h2>

                    <p className="text-slate-300 text-base leading-relaxed max-w-3xl">
                      {program.description}
                    </p>

                    <div className="pt-4">
                      <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-3">
                        Key Developmental Focus:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {program.focus.map((item, i) => (
                          <div key={i} className="flex items-center gap-2.5 text-sm text-slate-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Box inside Card */}
                  <div className="lg:w-80 p-6 rounded-2xl bg-slate-950/80 border border-slate-800/90 shrink-0 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm text-slate-300">
                        <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">Target Age</p>
                          <p className="font-bold text-white">{program.ageGroup}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm text-slate-300">
                        <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">Session Schedule</p>
                          <p className="font-semibold text-slate-200 text-xs">{program.schedule}</p>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/registration?program=${encodeURIComponent(program.title)}`}
                      className="w-full py-3.5 rounded-xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Register For This Program</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
