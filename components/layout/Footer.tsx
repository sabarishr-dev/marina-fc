import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight, Goal } from 'lucide-react';

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" /></svg>;
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4"><path d="M13.5 21v-8h2.75l.41-3.2H13.5V7.76c0-.93.26-1.56 1.59-1.56h1.7V3.34a22.7 22.7 0 0 0-2.48-.13c-2.46 0-4.14 1.5-4.14 4.25V9.8H7.4V13h2.77v8h3.33Z" /></svg>;
}

function YouTubeIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4"><path d="M21.58 7.19a2.99 2.99 0 0 0-2.1-2.12C17.63 4.57 12 4.57 12 4.57s-5.63 0-7.48.5a3 3 0 0 0-2.1 2.12A31.4 31.4 0 0 0 1.92 12c0 1.62.2 3.23.5 4.81a3 3 0 0 0 2.1 2.12c1.85.5 7.48.5 7.48.5s5.63 0 7.48-.5a3 3 0 0 0 2.1-2.12c.3-1.58.5-3.19.5-4.81 0-1.62-.2-3.23-.5-4.81ZM10.2 15.02V8.98L15.45 12l-5.25 3.02Z" /></svg>;
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 relative overflow-hidden">
      {/* Subtle background gradient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <img
                src="/logo.png"
                alt="Marina FC Logo"
                className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <div>
                <span className="text-xl font-black tracking-tight text-white flex items-center gap-1">
                  MARINA <span className="text-emerald-400">FOOTBALL CLUB</span>
                </span>
                <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
                  Grassroots to Competitive
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Empowering young football talent through AIFF/AFC-inspired coaching, structured sessions, all-weather training environments, and clear competitive pathways.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/marina_football_club?igsh=MWJmbWxxNng1MHFhZA=="
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/share/19EB8qipBz/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://youtube.com/@marinafc3248?si=6Ff_dIupAGPWZejc"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
              <Link
                href="/turf-rent"
                title="Turf Rent"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Turf Rent"
              >
                <Goal className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">About Academy</Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-emerald-400 transition-colors">Training Programs</Link>
              </li>
              <li>
                <Link href="/coaches" className="hover:text-emerald-400 transition-colors">Coaching Staff</Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-emerald-400 transition-colors">Parent Reviews</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-emerald-400 transition-colors">Academy Gallery</Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Academy Pathways</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/programs#foundation" className="hover:text-emerald-400 transition-colors">Foundation (5-8 yrs)</Link>
              </li>
              <li>
                <Link href="/programs#junior-dev" className="hover:text-emerald-400 transition-colors">Junior Dev (9-10 yrs)</Link>
              </li>
              <li>
                <Link href="/programs#advanced-dev" className="hover:text-emerald-400 transition-colors">Advanced (11-14 yrs)</Link>
              </li>
              <li>
                <Link href="/programs#competitive" className="hover:text-emerald-400 transition-colors">Competitive Pathway (15-18 yrs)</Link>
              </li>
              <li>
                <Link href="/registration" className="hover:text-emerald-400 font-bold text-emerald-400 flex items-center gap-1">
                  <span>Register Online</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Academy HQ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href="https://maps.app.goo.gl/Wmf6WbCuUnyddrYYA" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">
                  Chennai, Tamil Nadu
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+919176127400" className="hover:text-emerald-400 transition-colors">+91 9176127400</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:support@marinafootballclub.com" className="hover:text-emerald-400 transition-colors">support@marinafootballclub.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Marina Football Club. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
