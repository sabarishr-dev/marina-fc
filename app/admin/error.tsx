'use client';

import { useEffect } from 'react';
import { AlertTriangle, RotateCcw, ArrowLeft } from 'lucide-react';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Admin page error:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl border border-rose-500/20 bg-slate-900 p-8 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/10">
          <AlertTriangle className="h-8 w-8 text-rose-400" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-black text-white">Something went wrong</h2>
          <p className="text-sm text-slate-400">
            This page ran into an issue while loading. This is usually temporary — try again or head back to the dashboard.
          </p>
        </div>

        {error.message && (
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-left">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Error details</p>
            <p className="text-sm text-rose-300 font-mono break-words">{error.message}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 hover:bg-emerald-300 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
          <a
            href="/admin"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3 font-bold text-white hover:bg-slate-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </a>
        </div>
      </div>
    </main>
  );
}
