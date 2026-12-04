'use client';

import { useState, useTransition, useCallback, useRef } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import type { Invoice, Student } from '@/lib/portal/data';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';

type Mode = 'student' | 'attendance' | 'invoice' | 'payment' | 'achievement';
const today = new Date().toISOString().slice(0, 10);

type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export default function StaffEntryForm({
  mode,
  students,
  invoices,
  parents,
}: {
  mode: Mode;
  students: Student[];
  invoices?: Invoice[];
  parents?: { id: string; name: string; email: string }[];
}) {
  const safeStudents = students || [];
  const safeInvoices = invoices || [];
  const safeParents = parents || [];

  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState('');
  const [shareText, setShareText] = useState('');

  // --- Attendance-specific state ---
  const [attendanceDate, setAttendanceDate] = useState(today);
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(() => {
    // Default everyone to 'present'
    const init: Record<string, AttendanceStatus> = {};
    for (const s of students || []) init[s.id] = 'present';
    return init;
  });
  const [isFetching, setIsFetching] = useState(false);
  const [fetchNotice, setFetchNotice] = useState('');
  const lastFetchedDate = useRef('');

  const fetchAttendanceForDate = useCallback(async (date: string) => {
    if (!date || lastFetchedDate.current === date) return;
    lastFetchedDate.current = date;
    setIsFetching(true);
    setFetchNotice('');
    try {
      const res = await fetch(`/api/admin/attendance?date=${date}`);
      if (!res.ok) throw new Error('Could not load existing records.');
      const json = await res.json();
      const records: Record<string, string> = json.records || {};
      const newStatuses: Record<string, AttendanceStatus> = {};
      for (const s of safeStudents) {
        const existing = records[s.id] as AttendanceStatus | undefined;
        newStatuses[s.id] = existing ?? 'present';
      }
      setStatuses(newStatuses);
      const found = Object.keys(records).length;
      if (found > 0) {
        setFetchNotice(`✓ Loaded ${found} existing record${found > 1 ? 's' : ''} for ${date}. Review and update as needed.`);
      } else {
        setFetchNotice('No records saved yet for this date — starting fresh.');
      }
    } catch {
      setFetchNotice('Could not load existing records. You can still mark attendance below.');
    } finally {
      setIsFetching(false);
    }
  }, [safeStudents]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setAttendanceDate(newDate);
    if (newDate) fetchAttendanceForDate(newDate);
  };

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setStatuses((prev) => ({ ...prev, [studentId]: status }));
  };

  const markAll = (status: AttendanceStatus) => {
    const updated: Record<string, AttendanceStatus> = {};
    for (const s of safeStudents) updated[s.id] = status;
    setStatuses(updated);
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');
    setShareText('');
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const data: Record<string, unknown> = Object.fromEntries(form.entries());

    if (mode === 'attendance') {
      data.attendanceDate = attendanceDate;
      data.entries = safeStudents.map((student) => ({
        studentId: student.id,
        status: statuses[student.id] || 'present',
      }));
    }

    startTransition(async () => {
      const response = await fetch('/api/admin/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: mode, ...data }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok) {
        setNotice('Saved successfully.');
        if (mode === 'achievement') {
          const student = safeStudents.find((s) => s.id === data.studentId);
          const studentName = student ? student.full_name : 'Player';
          const title = String(data.title);
          const desc = String(data.description || '');
          const caption = `🏆 Huge congratulations to ${studentName} for achieving: "${title}" at Marina Football Club! ⚽️🔥\n\n${desc ? `"${desc}"\n\n` : ''}We are so proud of your dedication and growth! Keep up the amazing work! ⭐️\n\n#MarinaFC #FootballAcademy #YouthSports #PlayerAchievement`;
          setShareText(caption);
        }
        if (mode !== 'attendance') formEl.reset();
      } else {
        setNotice(result.error || 'Unable to save.');
      }
    });
  };

  if (!safeStudents.length && mode !== 'student')
    return (
      <p className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-5 text-amber-100">
        Create a student first.
      </p>
    );

  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      {/* Student mode */}
      {mode === 'student' && (
        <>
          <Input label="Student full name" name="fullName" />
          <Input label="Date of birth" name="dateOfBirth" type="date" />
          <label className="block text-sm font-bold">
            Programme
            <select required name="program" className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal">
              {ACADEMY_PROGRAMS.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title} ({p.ageGroup})
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-bold">
            Parent Account
            <select required name="parentClerkUserId" className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal">
              {safeParents.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.email})
                </option>
              ))}
            </select>
          </label>
        </>
      )}

      {/* Attendance mode — enhanced with date pre-fill */}
      {mode === 'attendance' && (
        <>
          <div className="space-y-2">
            <label className="block text-sm font-bold">
              Attendance date
              <input
                type="date"
                value={attendanceDate}
                onChange={handleDateChange}
                suppressHydrationWarning
                className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal"
              />
            </label>
            <p className="text-xs text-slate-400">
              You can select today or any previous date. Existing records will be pre-loaded.
            </p>
          </div>

          {/* Load status indicator */}
          {isFetching && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Loading existing attendance for {attendanceDate}…
            </div>
          )}
          {fetchNotice && !isFetching && (
            <p className={`text-xs rounded-lg px-3 py-2 ${fetchNotice.startsWith('✓') ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'}`}>
              {fetchNotice}
            </p>
          )}

          {/* Quick mark-all buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mark all:</span>
            {(['present', 'absent', 'late', 'excused'] as AttendanceStatus[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => markAll(s)}
                className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-colors ${
                  s === 'present' ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40' :
                  s === 'absent' ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/40' :
                  s === 'late' ? 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/40' :
                  'bg-slate-500/20 text-slate-300 hover:bg-slate-500/40'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Per-student attendance */}
          <div className="space-y-2">
            {safeStudents.map((student) => {
              const status = statuses[student.id] || 'present';
              return (
                <div
                  key={student.id}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 border transition-colors ${
                    status === 'present' ? 'bg-emerald-500/5 border-emerald-500/20' :
                    status === 'absent' ? 'bg-rose-500/5 border-rose-500/20' :
                    status === 'late' ? 'bg-amber-500/5 border-amber-500/20' :
                    'bg-slate-800/60 border-slate-700/30'
                  }`}
                >
                  <span>
                    <b className="text-sm">{student.full_name}</b>
                    <small className="block text-slate-400 text-xs">{student.program}</small>
                  </span>
                  <select
                    value={status}
                    onChange={(e) => handleStatusChange(student.id, e.target.value as AttendanceStatus)}
                    className="rounded-lg bg-slate-800 border border-slate-700 p-2 text-sm font-semibold"
                  >
                    <option value="present">✅ Present</option>
                    <option value="absent">❌ Absent</option>
                    <option value="late">⏰ Late</option>
                    <option value="excused">🔵 Excused</option>
                  </select>
                </div>
              );
            })}
          </div>

          {/* Summary pills */}
          <div className="flex gap-3 text-xs font-bold flex-wrap">
            {(['present', 'absent', 'late', 'excused'] as AttendanceStatus[]).map((s) => {
              const count = Object.values(statuses).filter((v) => v === s).length;
              return (
                <span key={s} className={`px-3 py-1 rounded-full capitalize ${
                  s === 'present' ? 'bg-emerald-500/15 text-emerald-300' :
                  s === 'absent' ? 'bg-rose-500/15 text-rose-300' :
                  s === 'late' ? 'bg-amber-500/15 text-amber-300' :
                  'bg-slate-500/15 text-slate-300'
                }`}>
                  {count} {s}
                </span>
              );
            })}
          </div>
        </>
      )}

      {/* Invoice mode */}
      {mode === 'invoice' && (
        <>
          <StudentSelect students={safeStudents} />
          <Input label="Billing month" name="billingMonth" type="date" defaultValue={today} />
          <Input label="Fee amount (₹)" name="amount" type="number" min="1" />
          <Input label="Due date" name="dueDate" type="date" defaultValue={today} />
        </>
      )}

      {/* Payment mode */}
      {mode === 'payment' && (
        <>
          <label className="block text-sm font-bold">
            Invoice
            <select required name="invoiceId" className="mt-1 block w-full rounded-xl bg-slate-950 p-3">
              {safeInvoices.map((invoice) => (
                <option key={invoice.id} value={invoice.id}>
                  {safeStudents.find((s) => s.id === invoice.student_id)?.full_name || 'Student'} · ₹{invoice.amount} · {invoice.status}
                </option>
              ))}
            </select>
          </label>
          <Input label="Payment amount (₹)" name="amount" type="number" min="1" />
          <label className="block text-sm font-bold">
            Method
            <select name="paymentMethod" className="mt-1 block w-full rounded-xl bg-slate-950 p-3">
              <option value="upi">UPI</option>
              <option value="cash">Cash</option>
              <option value="bank_transfer">Bank transfer</option>
              <option value="card">Card</option>
              <option value="other">Other</option>
            </select>
          </label>
          <Input label="Received on" name="receivedOn" type="date" defaultValue={today} />
          <Input label="Reference / receipt number" name="referenceNumber" required={false} />
        </>
      )}

      {/* Achievement mode */}
      {mode === 'achievement' && (
        <>
          <StudentSelect students={safeStudents} />
          <Input label="Achievement title" name="title" />
          <Input label="Date achieved" name="achievedOn" type="date" defaultValue={today} />
          <Input label="Description (optional)" name="description" required={false} />
        </>
      )}

      <button
        disabled={isPending}
        className="rounded-xl bg-emerald-400 px-5 py-3 font-black text-slate-950 disabled:opacity-50 flex items-center gap-2"
      >
        {isPending ? <Loader2 className="animate-spin" /> : 'Save record'}
      </button>

      {notice && (
        <p className={`text-sm font-semibold ${notice === 'Saved successfully.' ? 'text-emerald-300' : 'text-rose-400'}`}>
          {notice}
        </p>
      )}

      {shareText && (
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3">
          <p className="text-sm font-bold text-emerald-400">✨ Social Media Share Copy Ready!</p>
          <textarea
            readOnly
            value={shareText}
            className="w-full h-32 rounded-lg bg-slate-950 p-2.5 text-xs font-mono text-slate-300 border border-slate-800"
          />
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(shareText);
              alert('Copied to clipboard!');
            }}
            className="rounded-lg bg-emerald-400 px-4 py-2 text-xs font-black text-slate-950 cursor-pointer hover:bg-emerald-300 transition"
          >
            Copy Caption
          </button>
        </div>
      )}
    </form>
  );
}

function Input({
  label,
  help,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; help?: string }) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input
        required
        suppressHydrationWarning
        className="mt-1 block w-full rounded-xl bg-slate-950 p-3 font-normal"
        {...props}
      />
      {help && <small className="text-slate-400">{help}</small>}
    </label>
  );
}

function StudentSelect({ students }: { students: Student[] }) {
  const safeStudents = students || [];
  return (
    <label className="block text-sm font-bold">
      Student
      <select required name="studentId" className="mt-1 block w-full rounded-xl bg-slate-950 p-3">
        {safeStudents.map((student) => (
          <option key={student.id} value={student.id}>
            {student.full_name} — {student.program}
          </option>
        ))}
      </select>
    </label>
  );
}
