import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { Target, Shield, Heart, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import StatsSection from '@/components/home/StatsSection';
import AboutSlideshow from '@/components/about/AboutSlideshow';

export const metadata = {
  title: 'About Us | Marina Football Club',
  description: 'Learn about Marina Football Club mission, philosophy, training approach, and player pathways.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28">
        {/* Header Hero */}
        <section className="py-16 bg-slate-900 border-b border-slate-800 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Our Identity & Legacy
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 uppercase tracking-tight text-white">
              About <span className="text-emerald-400">Marina FC</span>
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              From a local academy in Mugalivakkam to a professional football ecosystem, Marina Football Club has grown through innovation, competitive structure, and strong educational partnerships.
            </p>
          </div>
        </section>

        {/* Mission & Vision Grid */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                  Developing Complete Footballers On & Off The Pitch
                </h2>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  At Marina Football Club, football is a vehicle for personal growth, resilience, and athletic mastery. Our 360-degree philosophy balances technical excellence with character building.
                </p>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Every training hour is structured through a scientific progression: warm-up, strengthening, technical session, game model, cool down, and de-brief.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Structured Age-Based Curriculum</h4>
                      <p className="text-xs text-slate-400">Tailored skill blueprints for every developmental stage.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">AIFF/AFC Licensed Coaches</h4>
                      <p className="text-xs text-slate-400">Experienced mentors with professional playing history.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Competitive League & Scout Exposure</h4>
                      <p className="text-xs text-slate-400">Weekly competitive fixtures and scout showcase matches.</p>
                    </div>
                  </div>
                </div>
              </div>

              <AboutSlideshow />
            </div>
          </div>
        </section>

        {/* Stats */}
        <StatsSection />

        {/* Core Values */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Academy Standards
              </span>
              <h2 className="text-3xl font-black mt-4 uppercase text-white tracking-tight">
                Our Core Pillars
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <Target className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-lg font-bold text-white">Technical Mastery</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Refining touch, pass execution, and dribbling efficiency through thousands of intentional repetitions.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <Shield className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-lg font-bold text-white">Tactical IQ</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Teaching players to read game situations, manipulate space, and execute dynamic team movements.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <Award className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-lg font-bold text-white">Athletic Conditioning</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Developing explosive speed, agility, endurance, and injury-reduction mechanics tailored to football.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <Heart className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-lg font-bold text-white">Character & Leadership</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Building sportsmanship, resilience, self-discipline, and teamwork that translate into all areas of life.
                </p>
              </div>
            </div>

            <div className="mt-16 text-center">
              <Link
                href="/registration"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/20 transition-all"
              >
                <span>Join Marina FC Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
