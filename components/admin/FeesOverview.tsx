'use client';

import { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Filter,
  TrendingUp,
  IndianRupee,
} from 'lucide-react';
import type { Invoice, Student } from '@/lib/portal/data';

type StatusFilter = 'all' | 'due' | 'paid' | 'overdue';

const STATUS_CONFIG = {
  paid: {
    label: 'Paid',
    icon: CheckCircle2,
    pill: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
    row: 'bg-emerald-500/5 border-emerald-500/15',
  },
  due: {
    label: 'Pending',
    icon: Clock,
    pill: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
    row: 'bg-amber-500/5 border-amber-500/15',
  },
  overdue: {
    label: 'Overdue',
    icon: AlertTriangle,
    pill: 'bg-rose-500/15 text-rose-300 border border-rose-500/30',
    row: 'bg-rose-500/5 border-rose-500/15',
  },
} as const;

export default function FeesOverview({
  invoices,
  students,
}: {
  invoices: Invoice[];
  students: Student[];
}) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');

  // Build a lookup for student names
  const studentMap = useMemo(
    () => Object.fromEntries(students.map((s) => [s.id, s])),
    [students],
  );

  // Summary counts & amounts
  const summary = useMemo(() => {
    const paid = invoices.filter((i) => i.status === 'paid');
    const due = invoices.filter((i) => i.status === 'due');
    const overdue = invoices.filter((i) => i.status === 'overdue');
    return {
      paid: { count: paid.length, amount: paid.reduce((a, i) => a + i.amount, 0) },
      due: { count: due.length, amount: due.reduce((a, i) => a + i.amount, 0) },
      overdue: { count: overdue.length, amount: overdue.reduce((a, i) => a + i.amount, 0) },
      total: invoices.length,
    };
  }, [invoices]);

  // Filtered + searched rows
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return invoices.filter((inv) => {
      if (filter !== 'all' && inv.status !== filter) return false;
      if (!q) return true;
      const student = studentMap[inv.student_id];
      const name = (student?.full_name || '').toLowerCase();
      const program = (student?.program || '').toLowerCase();
      const month = inv.billing_month.toLowerCase();
      return name.includes(q) || program.includes(q) || month.includes(q);
    });
  }, [invoices, filter, search, studentMap]);

  const filterBtns: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: summary.total },
    { key: 'due', label: 'Pending', count: summary.due.count },
    { key: 'overdue', label: 'Overdue', count: summary.overdue.count },
    { key: 'paid', label: 'Paid', count: summary.paid.count },
  ];

  return (
    <section className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryCard
          label="Pending"
          count={summary.due.count}
          amount={summary.due.amount}
          colorClass="from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-300"
          Icon={Clock}
        />
        <SummaryCard
          label="Overdue"
          count={summary.overdue.count}
          amount={summary.overdue.amount}
          colorClass="from-rose-500/20 to-rose-500/5 border-rose-500/30 text-rose-300"
          Icon={AlertTriangle}
        />
        <SummaryCard
          label="Paid"
          count={summary.paid.count}
          amount={summary.paid.amount}
          colorClass="from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300"
          Icon={TrendingUp}
          className="col-span-2 sm:col-span-1"
        />
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Filter Tabs */}
        <div className="flex items-center gap-1 rounded-xl bg-slate-900 p-1 flex-wrap">
          <Filter className="ml-1 h-3.5 w-3.5 text-slate-500 shrink-0" />
          {filterBtns.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilter(btn.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                filter === btn.key
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {btn.label}
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                  filter === btn.key ? 'bg-slate-950/30 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {btn.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search student, month…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl bg-slate-900 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-500 outline-none ring-1 ring-slate-800 focus:ring-emerald-500/50 sm:w-56"
          />
        </div>
      </div>

      {/* Table */}
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-500">
          {invoices.length === 0
            ? 'No invoices yet — create one above.'
            : 'No invoices match this filter.'}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-800 bg-slate-900 text-xs font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3 text-left">Student</th>
                <th className="px-4 py-3 text-left">Programme</th>
                <th className="px-4 py-3 text-left">Month</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-left">Due Date</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Paid On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-950">
              {rows.map((inv) => {
                const cfg = STATUS_CONFIG[inv.status] ?? STATUS_CONFIG.due;
                const Icon = cfg.icon;
                const student = studentMap[inv.student_id];
                return (
                  <tr
                    key={inv.id}
                    className={`transition-colors hover:bg-slate-800/40 ${cfg.row}`}
                  >
                    <td className="px-4 py-3 font-semibold text-white">
                      {student?.full_name ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {student?.program ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {formatMonth(inv.billing_month)}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-white">
                      ₹{inv.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {formatDate(inv.due_date)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${cfg.pill}`}
                      >
                        <Icon className="h-3 w-3" />
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {inv.paid_at ? formatDate(inv.paid_at) : <span className="text-slate-600">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Footer row count */}
          <div className="border-t border-slate-800 bg-slate-900 px-4 py-2 text-right text-xs text-slate-500">
            Showing {rows.length} of {invoices.length} invoices
          </div>
        </div>
      )}
    </section>
  );
}

/* ---- Sub-components ---- */

function SummaryCard({
  label,
  count,
  amount,
  colorClass,
  Icon,
  className = '',
}: {
  label: string;
  count: number;
  amount: number;
  colorClass: string;
  Icon: React.ElementType;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border bg-gradient-to-br p-4 ${colorClass} ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider opacity-70">{label}</span>
        <Icon className="h-4 w-4 opacity-70" />
      </div>
      <p className="mt-2 text-2xl font-black">{count}</p>
      <p className="mt-0.5 flex items-center gap-0.5 text-xs font-semibold opacity-70">
        <IndianRupee className="h-3 w-3" />
        {amount.toLocaleString('en-IN')}
      </p>
    </div>
  );
}

/* ---- Helpers ---- */

function formatMonth(dateStr: string) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

function formatDate(dateStr: string) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
