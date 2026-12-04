'use client';

import { useState, useTransition } from 'react';
import { Loader2, UserPlus, CheckCircle, AlertCircle } from 'lucide-react';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';

export default function ParentOnboarding({ parentClerkUserId }: { parentClerkUserId: string }) {
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const form = new FormData(e.currentTarget);
    const fullName = String(form.get('fullName') || '').trim();
    const dateOfBirth = String(form.get('dateOfBirth') || '').trim();
    const program = String(form.get('program') || '').trim();

    if (!fullName || !dateOfBirth || !program) {
      setError('Please fill in all fields.');
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch('/api/parent/register-player', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            dateOfBirth,
            program,
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok) {
          setSuccess(true);
          setTimeout(() => window.location.reload(), 1200);
        } else {
          setError(json.error || 'Failed to register player. Please contact the academy office.');
        }
      } catch {
        setError('A network error occurred. Please try again.');
      }
    });
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center animate-in fade-in duration-300">
        <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
        <p className="text-lg font-black text-white">Player registered!</p>
        <p className="text-sm text-slate-300 mt-1">Refreshing your portal…</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-700 bg-slate-900 p-6 space-y-5"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <p className="font-black text-white text-base">Register Your Player</p>
          <p className="text-xs text-slate-400">This will instantly link your child to your account</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/30 p-3 text-sm text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <label className="block text-sm font-bold text-slate-200">
        Player Full Name <span className="text-emerald-400">*</span>
        <input
          required
          type="text"
          name="fullName"
          placeholder="e.g. Arjun Sharma"
          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal placeholder-slate-500"
        />
      </label>

      <label className="block text-sm font-bold text-slate-200">
        Date of Birth <span className="text-emerald-400">*</span>
        <input
          required
          type="date"
          name="dateOfBirth"
          max={new Date().toISOString().slice(0, 10)}
          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
        />
      </label>

      <label className="block text-sm font-bold text-slate-200">
        Training Programme <span className="text-emerald-400">*</span>
        <select
          required
          name="program"
          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
        >
          {ACADEMY_PROGRAMS.map((p) => (
            <option key={p.id} value={p.title}>
              {p.title} ({p.ageGroup})
            </option>
          ))}
        </select>
      </label>

      <p className="text-xs text-slate-500">
        Once registered, the academy team will confirm your child&apos;s slot and reach out for next steps.
        You can also contact us at{' '}
        <a href="tel:+919176127400" className="text-emerald-400 hover:underline">
          +91 9176127400
        </a>
        .
      </p>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 px-5 py-3 font-black text-slate-950 disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Registering…
          </>
        ) : (
          <>
            <UserPlus className="w-4 h-4" />
            Register Player
          </>
        )}
      </button>
    </form>
  );
}
