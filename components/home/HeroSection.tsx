import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Trophy, Sparkles, Activity } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-40 pb-16 overflow-hidden bg-transparent">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_65%,transparent_100%)] opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.25),_transparent_36%),radial-gradient(circle_at_80%_20%,_rgba(74,222,128,0.2),_transparent_30%)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[220px] sm:w-[620px] sm:h-[340px] bg-emerald-500/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-emerald-950/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold tracking-wide uppercase shadow-lg shadow-emerald-500/10 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>From 2017 to 2026: Grassroots to Competitive Pathways</span>
        </div>
        {/* Supporting Paragraph */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
          A professional football ecosystem for young players, combining AIFF/AFC-standard coaching, all-weather training environments, and clear pathways from grassroots to competitive excellence.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <Link
            href="/registration"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-extrabold bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-3 transform hover:-translate-y-0.5"
          >
            <span>Register Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            href="/programs"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 transition-all flex items-center justify-center gap-2"
          >
            <span>View Programs</span>
          </Link>
        </div>

        <div className="mt-12 mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-500/30 bg-slate-900/70 shadow-2xl shadow-emerald-500/15 backdrop-blur-sm">
            <img
              src="/home/INI05900.jpg.jpeg"
              alt="Marina FC football training session"
              className="w-full h-[280px] sm:h-[360px] md:h-[420px] object-cover"
            />
            <div className="absolute inset-0 flex flex-col justify-end items-center p-6 sm:p-10 text-center bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent">
              <div className="max-w-2xl mx-auto flex flex-col items-center">
                <div className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-4 py-1.5 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-md mb-4 shadow-lg shadow-emerald-500/10">
                  <span>Marina FC</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Training in motion</span>
                </div>
                <p className="max-w-xl text-sm sm:text-base md:text-lg text-slate-100 font-medium leading-relaxed text-balance">
                  Football-first coaching, match-ready conditioning, and a clear pathway from grassroots to competitive performance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pill Indicators */}
        <div className="mt-14 pt-8 border-t border-slate-800/70 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Curriculum</p>
              <p className="text-sm font-bold text-slate-200">AIFF/AFC Aligned</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Coaches</p>
              <p className="text-sm font-bold text-slate-200">AFC-B & Grassroots</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Ages</p>
              <p className="text-sm font-bold text-slate-200">6 to 19 Years</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Facility</p>
              <p className="text-sm font-bold text-slate-200">Floodlit Pitches</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
