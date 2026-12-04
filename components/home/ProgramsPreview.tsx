import React from 'react';
import Link from 'next/link';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';
import { CheckCircle2, ArrowRight, Calendar, Users } from 'lucide-react';

export default function ProgramsPreview() {
  return (
    <section className="py-20 bg-slate-900/70 border-t border-slate-800 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Training Programs
            </span>
            <h2 className="text-3xl sm:text-5xl font-black mt-4 uppercase tracking-tight">
              Structured <span className="text-emerald-400">Development</span> Pathways
            </h2>
            <p className="mt-2 text-slate-400 text-base max-w-xl">
              Age-tailored coaching programs designed to take players from grassroots fundamentals to competitive performance.
            </p>
          </div>

          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>View All Program Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACADEMY_PROGRAMS.map((program) => (
            <div
              key={program.id}
              className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative border backdrop-blur-sm ${
                program.featured
                  ? 'bg-gradient-to-b from-emerald-950/40 to-slate-950 border-emerald-500/50 shadow-xl shadow-emerald-500/10 scale-[1.01]'
                  : 'bg-slate-950/80 border-slate-800 hover:border-emerald-500/30 hover:-translate-y-1'
              }`}
            >
              {program.badgeText && (
                <div className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500 text-slate-950 shadow-md">
                  {program.badgeText}
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                  <Users className="w-4 h-4" />
                  <span>{program.ageGroup}</span>
                </div>

                <h3 className="text-xl font-extrabold text-white mb-3">{program.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">{program.description}</p>

                <div className="space-y-2 mb-6">
                  {program.focus.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="pt-4 border-t border-slate-800/80 mb-4 flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">{program.schedule}</span>
                </div>

                <Link
                  href={`/registration?program=${encodeURIComponent(program.title)}`}
                  className={`w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                    program.featured
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                  }`}
                >
                  <span>Apply For {program.title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
