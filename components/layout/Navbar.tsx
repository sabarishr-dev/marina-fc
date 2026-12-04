'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Show, UserButton } from '@clerk/nextjs';
import { Menu, X, ArrowRight, PhoneCall, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'Turf Rent', href: '/turf-rent' },
    { name: 'Coaches', href: '/coaches' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname?.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3'
          : 'bg-gradient-to-b from-slate-950/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Marina FC Logo"
              className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <div>
              <span className="text-xl font-black tracking-tight text-white flex items-center gap-1">
                MARINA <span className="text-emerald-400">FC</span>
              </span>
              <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
                Grassroots to Competitive
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive(link.href)
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden xl:flex items-center gap-3">
            <Show when="signed-out">
              <Link href="/parent/login" className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700/60 transition-all">
                Parent portal
              </Link>
              <Link href="/admin/login" className="px-4 py-2 rounded-lg text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all">
                Staff login
              </Link>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700/60 transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Enquire Now</span>
            </Link>
            <Link
              href="/registration"
              className="px-5 py-2.5 rounded-lg text-sm font-extrabold bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Register Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[73px] bg-slate-950/95 border-b border-slate-800 backdrop-blur-xl px-4 py-6 shadow-2xl animate-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors flex items-center justify-between ${
                  isActive(link.href)
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {isActive(link.href) && <ShieldCheck className="w-5 h-5 text-emerald-400" />}
              </Link>
            ))}

            <div className="pt-4 mt-2 border-t border-slate-800 flex flex-col gap-3">
            <Show when="signed-out">
                <Link href="/parent/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-3 px-4 rounded-xl text-center font-bold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors">
                  Parent portal
                </Link>
                <Link href="/admin/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-3 px-4 rounded-xl text-center font-black text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors">
                  Staff login
                </Link>
              </Show>
              <Show when="signed-in">
                <div className="flex items-center justify-center gap-3 py-2 text-sm font-semibold text-slate-300">
                  <span>Signed in</span>
                  <UserButton />
                </div>
              </Show>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-xl text-center font-bold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Enquire Now</span>
              </Link>
              <Link
                href="/registration"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 px-4 rounded-xl text-center font-black bg-gradient-to-r from-emerald-500 to-green-500 text-slate-950 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
              >
                <span>Register Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
