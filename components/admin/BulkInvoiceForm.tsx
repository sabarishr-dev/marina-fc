'use client';

import { useState, useTransition, useMemo } from 'react';
import { Loader2, CheckSquare, Square, Users, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import type { Student } from '@/lib/portal/data';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';

const today = new Date().toISOString().slice(0, 10);

export default function BulkInvoiceForm({ students }: { students: Student[] }) {
  const safeStudents = students || [];

  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [programFilter, setProgramFilter] = useState('all');
  const [billingMonth, setBillingMonth] = useState(today);
  const [dueDate, setDueDate] = useState(today);
  const [amount, setAmount] = useState('');
  const [expanded, setExpanded] = useState(true);

  // Unique program list
  const programs = useMemo(() => {
    const set = new Set(safeStudents.map((s) => s.program));
    return Array.from(set).sort();
  }, [safeStudents]);

  // Students visible under current program filter
  const visibleStudents = useMemo(
    () => (programFilter === 'all' ? safeStudents : safeStudents.filter((s) => s.program === programFilter)),
    [safeStudents, programFilter],
  );

  const allVisibleSelected =
    visibleStudents.length > 0 && visibleStudents.every((s) => selectedIds.has(s.id));

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAllVisible = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        visibleStudents.forEach((s) => next.delete(s.id));
      } else {
        visibleStudents.forEach((s) => next.add(s.id));
      }
      return next;
    });
  };

  const clearAll = () => setSelectedIds(new Set());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    if (!selectedIds.size) { setNotice('Select at least one student.'); return; }
    const amt = Number(amount);
    if (!amt || amt <= 0) { setNotice('Enter a valid amount.'); return; }

    startTransition(async () => {
      const res = await fetch('/api/admin/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'bulk_invoice',
          studentIds: Array.from(selectedIds),
          billingMonth,
          dueDate,
          amount: amt,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setNotice(`✅ Created ${selectedIds.size} invoice${selectedIds.size > 1 ? 's' : ''} successfully!`);
        setSelectedIds(new Set());
        setAmount('');
      } else {
        setNotice(json.error || 'Failed to create invoices.');
      }
    });
  };

  if (!safeStudents.length) {
    return (
      <p className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-5 text-amber-100">
        Add students first before creating bulk invoices.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
      {/* Header / toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-slate-800/40 transition-colors"
      >
        <span className="flex items-center gap-2 font-bold text-white">
          <Zap className="h-4 w-4 text-emerald-400" />
          Bulk invoice
          {selectedIds.size > 0 && (
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-black text-slate-950">
              {selectedIds.size} selected
            </span>
          )}
        </span>
        {expanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
      </button>

      {expanded && (
        <div className="space-y-5 px-6 pb-6 pt-2">
          {/* Shared billing fields */}
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-sm font-bold">
              Billing month
              <input
                required
                type="date"
                value={billingMonth}
                onChange={(e) => setBillingMonth(e.target.value)}
                suppressHydrationWarning
                className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal"
              />
            </label>
            <label className="block text-sm font-bold">
              Due date
              <input
                required
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                suppressHydrationWarning
                className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal"
              />
            </label>
            <label className="block text-sm font-bold">
              Fee amount (₹)
              <input
                required
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 3000"
                className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal"
              />
            </label>
          </div>

          {/* Programme filter */}
          <div className="flex flex-wrap items-center gap-2">
            <Users className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Filter by programme:</span>
            {['all', ...programs].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setProgramFilter(p)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all capitalize ${
                  programFilter === p
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {p === 'all' ? `All (${safeStudents.length})` : p}
              </button>
            ))}
          </div>

          {/* Select all / clear row */}
          <div className="flex items-center justify-between rounded-xl bg-slate-800/50 px-4 py-2.5">
            <button
              type="button"
              onClick={toggleAllVisible}
              className="flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {allVisibleSelected
                ? <CheckSquare className="h-4 w-4" />
                : <Square className="h-4 w-4" />}
              {allVisibleSelected ? 'Deselect all visible' : 'Select all visible'}
              <span className="text-slate-400 font-normal">({visibleStudents.length})</span>
            </button>
            {selectedIds.size > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs text-rose-400 hover:text-rose-300 transition-colors"
              >
                Clear all ({selectedIds.size})
              </button>
            )}
          </div>

          {/* Student checklist */}
          <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
            {visibleStudents.map((student) => {
              const isSelected = selectedIds.has(student.id);
              return (
                <label
                  key={student.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                    isSelected
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isSelected}
                    onChange={() => toggleOne(student.id)}
                  />
                  <div
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 transition-all ${
                      isSelected ? 'border-emerald-400 bg-emerald-400' : 'border-slate-600'
                    }`}
                  >
                    {isSelected && (
                      <svg className="h-2.5 w-2.5 text-slate-950" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold text-white truncate">{student.full_name}</span>
                    <span className="block text-xs text-slate-400">{student.program}</span>
                  </span>
                </label>
              );
            })}
          </div>

          {/* Total preview */}
          {selectedIds.size > 0 && Number(amount) > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
              <span className="text-sm text-slate-300">
                <span className="font-bold text-white">{selectedIds.size}</span> student{selectedIds.size > 1 ? 's' : ''} × ₹{Number(amount).toLocaleString('en-IN')}
              </span>
              <span className="text-lg font-black text-emerald-400">
                = ₹{(selectedIds.size * Number(amount)).toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending || selectedIds.size === 0}
            className="flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 font-black text-slate-950 disabled:opacity-40 hover:bg-emerald-300 transition-colors"
          >
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
            {isPending ? 'Creating…' : `Create ${selectedIds.size || ''} Invoice${selectedIds.size !== 1 ? 's' : ''}`}
          </button>

          {notice && (
            <p className={`text-sm font-semibold ${notice.startsWith('✅') ? 'text-emerald-300' : 'text-rose-400'}`}>
              {notice}
            </p>
          )}
        </div>
      )}
    </form>
  );
}
