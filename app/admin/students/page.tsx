import { requireAdmin } from '@/lib/auth/roles';
import { getAdminWorkspace } from '@/lib/portal/data';
import StudentManagementClient from './StudentManagementClient';
import { createClerkClient } from '@clerk/nextjs/server';

export default async function Page() {
  await requireAdmin();
  const data = await getAdminWorkspace();

  if ((data as any).error) {
    return (
      <main className="min-h-screen bg-slate-950 p-6 text-white max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-emerald-400">Add Student & Link Parent</h1>
        <div className="my-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200">
          <p className="font-bold">Failed to load database records:</p>
          <p className="mt-2 text-sm">{(data as any).error}</p>
        </div>
        <a className="mt-8 inline-block text-emerald-400 hover:underline" href="/admin">
          ← Staff portal
        </a>
      </main>
    );
  }

  const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
  const clerkUsers = await clerk.users.getUserList({ limit: 100 });
  const parents = clerkUsers.data.map((user) => ({
    id: user.id,
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'No Name',
    email: user.emailAddresses[0]?.emailAddress || 'No Email',
  }));

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white max-w-4xl mx-auto">
      <h1 className="text-3xl font-black text-emerald-400">Add Student & Link Parent</h1>
      <p className="my-4 text-slate-400">
        Register a new player and choose their parent to automatically link the Parent Portal account.
      </p>
      <StudentManagementClient initialStudents={data.students} parents={parents} />
      <a className="mt-8 inline-block text-emerald-400 hover:underline" href="/admin">
        ← Staff portal
      </a>
    </main>
  );
}
