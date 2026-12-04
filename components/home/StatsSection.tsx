import React from 'react';
import { ACADEMY_STATS } from '@/lib/data/stats';

export default function StatsSection() {
  return (
    <section className="bg-slate-900/80 border-y border-slate-800 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_rgba(16,185,129,0.14),_transparent_35%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {ACADEMY_STATS.map((stat) => (
            <div
              key={stat.id}
              className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-emerald-500/30 transition-all duration-300 group shadow-lg shadow-slate-950/40"
            >
              <div className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-300 tracking-tight group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="mt-2 text-base font-bold text-white uppercase tracking-wider">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
