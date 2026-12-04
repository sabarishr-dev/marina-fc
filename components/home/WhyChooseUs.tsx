import React from 'react';
import { UserCheck, Target, Zap, Shield, Flame, TrendingUp } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: UserCheck,
      title: 'Professional Coaching',
      description: 'Mentored by AIFF/AFC-licensed coaches and former professional players committed to holistic development.',
    },
    {
      icon: Target,
      title: 'Age-Based Training',
      description: 'Customized developmental curricula specifically structured for grassroots (6-9), junior (10-13), and youth (14+).',
    },
    {
      icon: Zap,
      title: 'Technical Development',
      description: 'Heavy emphasis on ball mastery, first touch precision, 1v1 skill execution, and decision making under pressure.',
    },
    {
      icon: Flame,
      title: 'Fitness & Conditioning',
      description: 'Age-appropriate athletic development focused on speed, agility, functional core strength, and injury prevention.',
    },
    {
      icon: Shield,
      title: 'Competitive Matches',
      description: 'Weekly scheduled league fixtures, regional cups, and showcase tournaments against competitive opposition.',
    },
    {
      icon: TrendingUp,
      title: 'Player Development',
      description: 'Regular video analysis, individual progress reports, and direct pathways to professional club trials.',
    },
  ];

  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Why Choose Marina FC
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-4 uppercase tracking-tight">
            Built for <span className="text-emerald-400">Excellence</span> & Character
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            We produce not just professional players, but disciplined individuals guided by technical excellence, team values, and strong session-based learning.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors duration-300">
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold mt-6 text-white group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
