import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ACADEMY_COACHES } from '@/lib/data/coaches';
import { Award, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Coaching Staff | Marina Football Club',
  description: 'Meet Marina Football Club coaches and physical performance specialists dedicated to youth athlete success.',
};

export default function CoachesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28">
        {/* Header Hero */}
        <section className="py-16 bg-slate-900 border-b border-slate-800 text-center relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              World Class Mentorship
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 uppercase tracking-tight text-white">
              Our <span className="text-emerald-400">Coaching Staff</span>
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Our instructors hold top AIFF and FIFA credentials, bringing decades of professional playing and competitive coaching experience to your child training.
            </p>
          </div>
        </section>

        {/* Coaches Grid */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {ACADEMY_COACHES.map((coach) => (
                <div
                  key={coach.id}
                  className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 flex flex-col sm:flex-row shadow-xl"
                >
                  <div className="sm:w-2/5 relative h-72 sm:h-auto bg-slate-950">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent sm:hidden" />
                  </div>

                  <div className="sm:w-3/5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md border border-emerald-500/30">
                        {coach.experience}
                      </span>

                      <h2 className="text-2xl font-black text-white mt-2">{coach.name}</h2>
                      <p className="text-xs font-bold text-emerald-400">{coach.role}</p>

                      <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                          Qualifications & Certifications:
                        </p>
                        {coach.qualifications.map((qual, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                            <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{qual}</span>
                          </div>
                        ))}
                      </div>

                      <p className="mt-4 text-xs text-slate-300 leading-relaxed">{coach.bio}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80">
                      <span className="text-[11px] text-slate-400 block font-semibold">Specialization:</span>
                      <span className="text-xs font-bold text-emerald-300">{coach.specialization}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 rounded-3xl bg-slate-900/60 border border-slate-800 text-center max-w-3xl mx-auto">
              <h3 className="text-xl font-bold text-white">Want to train under our AIFF/AFC coaching staff?</h3>
              <p className="text-sm text-slate-400 mt-2">Book a trial session and get evaluated by our head director.</p>
              <Link
                href="/registration"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all"
              >
                <span>Book Trial Session</span>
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
