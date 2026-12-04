import React from 'react';
import Link from 'next/link';
import { ACADEMY_COACHES } from '@/lib/data/coaches';
import { ArrowRight, Award } from 'lucide-react';

export default function CoachesTeaser() {
  return (
    <section className="py-20 bg-slate-950/80 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_38%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Coaching Staff
            </span>
            <h2 className="text-3xl sm:text-5xl font-black mt-4 uppercase tracking-tight">
              Guided By <span className="text-emerald-400">Professionals</span>
            </h2>
            <p className="mt-2 text-slate-400 text-base max-w-xl">
              Our licenses and qualifications ensure your child receives AIFF / AFC-standard tactical and technical instruction.
            </p>
          </div>

          <Link
            href="/coaches"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>Meet All Coaches</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACADEMY_COACHES.map((coach) => (
            <div
              key={coach.id}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 group flex flex-col justify-between shadow-lg shadow-slate-950/40"
            >
              <div className="relative h-64 w-full bg-slate-950 overflow-hidden">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md border border-emerald-500/30 backdrop-blur-md">
                    {coach.experience}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {coach.name}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-400 mt-0.5">{coach.role}</p>

                  <div className="mt-3 pt-3 border-t border-slate-800 space-y-1.5">
                    {coach.qualifications.slice(0, 2).map((qual, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{qual}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {coach.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
