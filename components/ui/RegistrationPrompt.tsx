'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { X, Trophy, ArrowRight } from 'lucide-react';

export default function RegistrationPrompt() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Do not show the popup on registration or portal pages
    const isRestrictedPath =
      pathname?.startsWith('/registration') ||
      pathname?.startsWith('/admin') ||
      pathname?.startsWith('/parent');

    if (isRestrictedPath) return;

    // Check if user dismissed it during this session
    const isDismissed = sessionStorage.getItem('registration-prompt-dismissed');
    if (isDismissed === 'true') return;

    // Set a timer for 30 seconds (30,000 ms)
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, [pathname]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('registration-prompt-dismissed', 'true');
  };

  const handleRegisterRedirect = () => {
    setIsOpen(false);
    sessionStorage.setItem('registration-prompt-dismissed', 'true');
    router.push('/registration');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300">
      {/* Modal Card */}
      <div 
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-emerald-500/30 bg-slate-900/90 p-8 text-center shadow-2xl shadow-emerald-500/10 backdrop-blur-xl animate-in fade-in zoom-in duration-300"
        role="dialog"
        aria-modal="true"
      >
        {/* Decorative Top Glow */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="mx-auto w-16 h-16 mb-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
          <Trophy className="w-8 h-8" />
        </div>

        <h3 className="text-2xl font-black text-white uppercase tracking-tight sm:text-3xl">
          Kickstart Your <span className="text-emerald-400">Football Career!</span>
        </h3>
        
        <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
          Ready to join the Marina FC family? Register today for a trial session and get evaluated by our professional AIFF/AFC licensed coaching staff!
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <button
            onClick={handleRegisterRedirect}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-extrabold bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleClose}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 transition-all cursor-pointer"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}
