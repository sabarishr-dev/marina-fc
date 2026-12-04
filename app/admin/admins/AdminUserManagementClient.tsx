'use client';

import { useState, useTransition } from 'react';
import { Loader2, Trash2, Plus } from 'lucide-react';

type AdminUser = {
  id: string;
  email: string;
  created_at: string;
};

export default function AdminUserManagementClient({ initialAdmins }: { initialAdmins: AdminUser[] }) {
  const [admins, setAdmins] = useState<AdminUser[]>(initialAdmins);
  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState('');
  const [errorNotice, setErrorNotice] = useState('');

  const handleAddAdmin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');
    setErrorNotice('');

    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const email = String(form.get('email')).trim().toLowerCase();

    if (!email || !email.includes('@')) {
      setErrorNotice('Please enter a valid email address.');
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch('/api/admin/portal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'add_admin', email }),
        });

        const result = await response.json();
        if (response.ok) {
          setNotice(`Successfully added ${email} as administrator.`);
          formEl.reset();
          // Optimistically/actually reload/refresh local list
          setAdmins((prev) => [...prev, { id: Math.random().toString(), email, created_at: new Date().toISOString() }]);
        } else {
          setErrorNotice(result.error || 'Failed to add admin.');
        }
      } catch {
        setErrorNotice('A network error occurred. Please try again.');
      }
    });
  };

  const handleDeleteAdmin = async (email: string) => {
    if (email === 'admin@marinafootballclub.com') {
      alert('The default admin cannot be deleted.');
      return;
    }

    if (!confirm(`Are you sure you want to remove ${email} from administrators?`)) {
      return;
    }

    setNotice('');
    setErrorNotice('');

    startTransition(async () => {
      try {
        const response = await fetch('/api/admin/portal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'delete_admin', email }),
        });

        const result = await response.json();
        if (response.ok) {
          setNotice(`Successfully removed ${email}.`);
          setAdmins((prev) => prev.filter((admin) => admin.email !== email));
        } else {
          setErrorNotice(result.error || 'Failed to remove admin.');
        }
      } catch {
        setErrorNotice('A network error occurred. Please try again.');
      }
    });
  };

  return (
    <div className="space-y-8 mt-6">
      {/* Add Admin Form */}
      <form onSubmit={handleAddAdmin} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
        <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
          <Plus size={20} /> Add New Admin
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            required
            type="email"
            name="email"
            placeholder="staff@marinafc.com"
            className="flex-1 rounded-xl bg-slate-950 p-3 text-white border border-slate-800 focus:outline-none focus:border-emerald-500"
          />
          <button
            disabled={isPending}
            type="submit"
            className="rounded-xl bg-emerald-400 px-6 py-3 font-black text-slate-950 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer hover:bg-emerald-300 transition"
          >
            {isPending ? <Loader2 className="animate-spin" size={18} /> : 'Add Admin'}
          </button>
        </div>
        {notice && <p className="text-sm text-emerald-300 font-medium">{notice}</p>}
        {errorNotice && <p className="text-sm text-rose-400 font-medium">{errorNotice}</p>}
      </form>

      {/* Admin List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-xl font-bold mb-4">Current Administrators</h2>
        <div className="divide-y divide-slate-800">
          {admins.map((admin) => (
            <div key={admin.id} className="py-4 flex justify-between items-center first:pt-0 last:pb-0">
              <div>
                <p className="font-bold text-slate-100">{admin.email}</p>
                <p className="text-xs text-slate-400">
                  Added on: {new Date(admin.created_at).toLocaleDateString()}
                </p>
              </div>
              {admin.email !== 'admin@marinafootballclub.com' && (
                <button
                  disabled={isPending}
                  onClick={() => handleDeleteAdmin(admin.email)}
                  className="p-2 text-slate-400 hover:text-rose-400 transition disabled:opacity-50 cursor-pointer"
                  title="Remove Admin"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          ))}
          {admins.length === 0 && (
            <p className="text-slate-400 text-sm py-4">No administrators found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
