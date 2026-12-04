'use client';

import { useState, useTransition } from 'react';
import { Loader2, Trash2, Plus, Calendar, BookOpen, User } from 'lucide-react';
import type { Student } from '@/lib/portal/data';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';

type ParentUser = {
  id: string;
  name: string;
  email: string;
};

export default function StudentManagementClient({
  initialStudents,
  parents,
}: {
  initialStudents: Student[];
  parents: ParentUser[];
}) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState('');
  const [errorNotice, setErrorNotice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const sortedStudents = students
    .filter((s) => s.full_name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => a.full_name.localeCompare(b.full_name));

  const handleAddStudent = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');
    setErrorNotice('');

    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const fullName = String(form.get('fullName')).trim();
    const dateOfBirth = String(form.get('dateOfBirth')).trim();
    const program = String(form.get('program')).trim();
    const parentClerkUserId = String(form.get('parentClerkUserId')).trim();

    if (fullName.length < 2 || !dateOfBirth || program.length < 2 || !parentClerkUserId) {
      setErrorNotice('Please fill out all fields correctly.');
      return;
    }

    startTransition(async () => {
      let isSuccess = false;
      try {
        const response = await fetch('/api/admin/portal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'student',
            fullName,
            dateOfBirth,
            program,
            parentClerkUserId,
          }),
        });

        const result = await response.json();
        if (response.ok) {
          isSuccess = true;
          setNotice(`Successfully added student ${fullName}.`);
          formEl.reset();
          window.location.reload();
        } else {
          setErrorNotice(result.error || 'Failed to add student.');
        }
      } catch {
        if (!isSuccess) {
          setErrorNotice('A network error occurred. Please try again.');
        }
      }
    });
  };

  const handleDeleteStudent = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete student ${name}? This will permanently remove all their associated invoices, payments, attendance, and achievements.`)) {
      return;
    }

    setNotice('');
    setErrorNotice('');

    startTransition(async () => {
      try {
        const response = await fetch('/api/admin/portal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'delete_student', id }),
        });

        const result = await response.json();
        if (response.ok) {
          setNotice(`Successfully deleted student ${name}.`);
          setStudents((prev) => prev.filter((s) => s.id !== id));
        } else {
          setErrorNotice(result.error || 'Failed to delete student.');
        }
      } catch {
        setErrorNotice('A network error occurred. Please try again.');
      }
    });
  };

  return (
    <div className="space-y-8 mt-6">
      {/* Add Student Form */}
      <form onSubmit={handleAddStudent} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
        <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
          <Plus size={20} /> Add New Student
        </h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-bold text-slate-200">
            Student Full Name
            <input
              required
              type="text"
              name="fullName"
              placeholder="e.g. John Doe"
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
            />
          </label>

          <label className="block text-sm font-bold text-slate-200">
            Date of Birth
            <input
              required
              type="date"
              name="dateOfBirth"
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-bold text-slate-200">
            Programme
            <select
              required
              name="program"
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
            >
              {ACADEMY_PROGRAMS.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title} ({p.ageGroup})
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-bold text-slate-200">
            Parent Account
            <select
              required
              name="parentClerkUserId"
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
            >
              {parents.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.email})
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          disabled={isPending}
          type="submit"
          className="rounded-xl bg-emerald-400 px-6 py-3 font-black text-slate-950 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer hover:bg-emerald-300 transition"
        >
          {isPending ? <Loader2 className="animate-spin" size={18} /> : 'Save Student'}
        </button>

        {notice && <p className="text-sm text-emerald-300 font-medium">{notice}</p>}
        {errorNotice && <p className="text-sm text-rose-400 font-medium">{errorNotice}</p>}
      </form>

      {/* Student List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 flex flex-col h-[500px]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
          <h2 className="text-xl font-bold">Current Students ({students.length})</h2>
          <input
            type="text"
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-normal"
          />
        </div>
        
        <div className="flex-1 overflow-auto border border-slate-800 rounded-xl bg-slate-950/50">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900 text-xs uppercase text-slate-400 sticky top-0 border-b border-slate-800">
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold hidden md:table-cell">DOB</th>
                <th className="px-4 py-3 font-semibold">Program</th>
                <th className="px-4 py-3 font-semibold hidden sm:table-cell">Parent</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {sortedStudents.map((student) => {
                const parent = parents.find((p) => p.id === (student as any).parent_clerk_user_id);
                return (
                  <tr key={student.id} className="hover:bg-slate-800/30 transition">
                    <td className="px-4 py-3 font-bold text-emerald-400 whitespace-nowrap">
                      {student.full_name}
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell whitespace-nowrap">
                      {student.date_of_birth}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {student.program}
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-xs max-w-[200px] truncate" title={parent ? `${parent.name} (${parent.email})` : 'Unknown Parent'}>
                      {parent ? parent.name : 'Unknown'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        disabled={isPending}
                        onClick={() => handleDeleteStudent(student.id, student.full_name)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition disabled:opacity-50 cursor-pointer"
                        title="Delete Student"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {sortedStudents.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    {students.length === 0 ? 'No students registered yet.' : 'No students match your search.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
