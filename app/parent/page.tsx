import { UserButton } from '@clerk/nextjs';
import { requireParent } from '@/lib/auth/roles';
import { getParentPortalData } from '@/lib/portal/data';
import ParentAchievements from '@/components/parent/ParentAchievements';
import ParentOnboarding from '@/components/parent/ParentOnboarding';

const label = (value: string) =>
  new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' }).format(new Date(`${value}T00:00:00`));

export default async function ParentPortalPage() {
  const { userId, firstName } = await requireParent();
  const data = await getParentPortalData(userId);
  const currentInvoice = data.invoices[0];
  const present = data.attendance.filter((record) => record.status === 'present').length;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/80">
        <div className="max-w-6xl mx-auto px-5 py-5 flex justify-between items-center">
          <div>
            <p className="text-emerald-400 text-xs font-black uppercase tracking-widest">Marina FC</p>
            <h1 className="text-2xl font-black">Parent Portal</h1>
          </div>
          <UserButton />
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-5 sm:p-8">
        <h2 className="text-xl font-bold">Welcome, {firstName}</h2>

        {!data.configured ? (
          <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-amber-100">
            The portal is ready, but student data is not connected yet. Add the Supabase server credentials
            and run the supplied migration to show your family&apos;s records.
          </div>
        ) : data.students.length === 0 ? (
          /* ── Self-Onboarding: parent can register their child directly ── */
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-300">
              <p className="text-base font-semibold text-white mb-1">No players linked yet</p>
              <p className="text-sm text-slate-400">
                Add your child&apos;s details below and they will be linked to your account automatically.
              </p>
            </div>
            <ParentOnboarding parentClerkUserId={userId} />
          </div>
        ) : (
          <>
            <section className="grid gap-4 mt-6 sm:grid-cols-3">
              <Card
                title="Students"
                value={String(data.students.length)}
                detail={data.students.map((student) => student.full_name).join(', ')}
              />
              <Card
                title="Current billing"
                value={currentInvoice ? currentInvoice.status.toUpperCase() : 'NO INVOICE'}
                detail={currentInvoice ? `${label(currentInvoice.billing_month)} · ₹${currentInvoice.amount}` : 'No billing record'}
              />
              <Card
                title="Attendance"
                value={`${present}/${data.attendance.length}`}
                detail="Present in recent sessions"
              />
            </section>

            <section className="mt-8 grid gap-6 lg:grid-cols-2">
              <Panel title="Billing status">
                {data.invoices.slice(0, 6).map((invoice) => (
                  <Row key={invoice.id} title={label(invoice.billing_month)} value={`₹${invoice.amount} · ${invoice.status}`} />
                ))}
              </Panel>
              <Panel title="Recent attendance">
                {data.attendance.slice(0, 8).map((record) => (
                  <Row
                    key={record.id}
                    title={data.students.find((s) => s.id === record.student_id)?.full_name || 'Student'}
                    value={`${record.attendance_date} · ${record.status}`}
                  />
                ))}
              </Panel>
            </section>

            <section className="mt-6 grid gap-6 lg:grid-cols-2">
              <Panel title="Payment history">
                {data.payments.length ? (
                  data.payments.map((payment) => (
                    <Row
                      key={payment.id}
                      title={`₹${payment.amount} · ${payment.payment_method}`}
                      value={`${payment.received_on}${payment.reference_number ? ` · ${payment.reference_number}` : ''}`}
                    />
                  ))
                ) : (
                  <p className="text-slate-400">No payments have been recorded yet.</p>
                )}
              </Panel>
              <Panel title="Achievements">
                <ParentAchievements achievements={data.achievements} students={data.students} />
              </Panel>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

function Card({ title, value, detail }: { title: string; value: string; detail: string }) {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</p>
      <p className="mt-2 text-2xl font-black text-emerald-400">{value}</p>
      <p className="mt-1 text-sm text-slate-300">{detail}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
      <h3 className="font-black mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Row({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-800 last:border-0 pb-3 last:pb-0 text-sm">
      <span className="font-semibold">{title}</span>
      <span className="text-slate-400 text-right">{value}</span>
    </div>
  );
}
