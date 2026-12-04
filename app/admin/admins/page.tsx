import { requireAdmin } from '@/lib/auth/roles';
import { getAdmins } from '@/lib/portal/data';
import AdminUserManagementClient from './AdminUserManagementClient';

export default async function AdminUsersPage() {
  await requireAdmin();
  const admins = await getAdmins();

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white max-w-4xl mx-auto">
      <h1 className="text-3xl font-black text-emerald-400">Admin Users</h1>
      <p className="my-4 text-slate-400">
        Authorized staff who can access the staff portal. The default admin (admin@marinafootballclub.com) cannot be deleted.
      </p>

      <AdminUserManagementClient initialAdmins={admins} />

      <a className="mt-8 inline-block text-emerald-400 hover:underline" href="/admin">
        ← Staff portal
      </a>
    </main>
  );
}
