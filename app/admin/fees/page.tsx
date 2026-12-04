import { requireAdmin } from '@/lib/auth/roles';
import { getAdminWorkspace } from '@/lib/portal/data';
import StaffEntryForm from '@/components/admin/StaffEntryForm';
import FeesOverview from '@/components/admin/FeesOverview';
import BulkInvoiceForm from '@/components/admin/BulkInvoiceForm';

export default async function Page() {
  await requireAdmin();
  const data = await getAdminWorkspace();

  if ((data as any).error) {
    return (
      <main className="min-h-screen bg-slate-950 p-6 text-white">
        <h1 className="text-3xl font-black">Fees &amp; payments</h1>
        <div className="my-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200">
          <p className="font-bold">Failed to load database records:</p>
          <p className="mt-2 text-sm">{(data as any).error}</p>
        </div>
        <a className="text-emerald-400" href="/admin">← Staff portal</a>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-black">Fees &amp; payments</h1>
        <a className="text-sm text-emerald-400 hover:underline" href="/admin">← Staff portal</a>
      </div>

      {/* Action forms */}
      <div className="mb-10 grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 text-xl font-bold">Create invoice</h2>
          <StaffEntryForm mode="invoice" students={data.students} invoices={data.invoices} />
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold">Record payment</h2>
          <StaffEntryForm mode="payment" students={data.students} invoices={data.invoices} />
        </section>
      </div>

      {/* Bulk invoice */}
      <section className="mb-10">
        <h2 className="mb-3 text-xl font-bold">Bulk invoice</h2>
        <p className="mb-3 text-sm text-slate-400">Generate invoices for multiple students in one click — choose a programme, tick the students, set the fee, and submit.</p>
        <BulkInvoiceForm students={data.students} />
      </section>

      {/* Invoice overview with filter */}
      <section>
        <h2 className="mb-4 text-xl font-bold">Invoice overview</h2>
        <FeesOverview invoices={data.invoices} students={data.students} />
      </section>
    </main>
  );
}
