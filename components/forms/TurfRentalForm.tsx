'use client';

import { useState, useTransition } from 'react';
import { CheckCircle, Loader2, Send } from 'lucide-react';
import { submitEnquiryToCrm } from '@/lib/crm/service';

type FormState = { name: string; phone: string; email: string; date: string; startTime: string; duration: string; players: string; purpose: string };
const initialState: FormState = { name: '', phone: '', email: '', date: '', startTime: '', duration: '1 hour', players: '10', purpose: 'Football match' };

export default function TurfRentalForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    startTransition(async () => {
      const message = `Turf rental request\nDate: ${form.date}\nStart time: ${form.startTime}\nDuration: ${form.duration}\nPlayers: ${form.players}\nPurpose: ${form.purpose}`;
      const result = await submitEnquiryToCrm({ name: form.name, phone: form.phone, email: form.email, subject: 'Turf rental booking request', message });
      if (result.success) setSubmitted(true);
      else setError(result.error || 'Unable to send your request. Please try again.');
    });
  };

  if (submitted) return <div className="rounded-3xl border border-emerald-500/30 bg-slate-900 p-8 text-center"><CheckCircle className="w-12 h-12 mx-auto text-emerald-400" /><h3 className="mt-4 text-xl font-black">Request received</h3><p className="mt-2 text-slate-300">Our team will confirm turf availability and pricing with you shortly.</p><button onClick={() => { setForm(initialState); setSubmitted(false); }} className="mt-6 rounded-xl bg-slate-800 px-5 py-2 text-sm font-bold">Make another request</button></div>;

  return <form onSubmit={submit} className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
    {error && <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Your name" name="name" value={form.name} onChange={update} /><Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={update} /><Field label="Email address" name="email" type="email" value={form.email} onChange={update} /><Field label="Preferred date" name="date" type="date" value={form.date} onChange={update} min={new Date().toISOString().slice(0, 10)} /></div>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Start time" name="startTime" type="time" value={form.startTime} onChange={update} /><Select label="Duration" name="duration" value={form.duration} onChange={update} options={['1 hour', '1.5 hours', '2 hours', 'More than 2 hours']} /></div>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Expected players" name="players" type="number" value={form.players} onChange={update} min="2" max="30" /><Select label="Purpose" name="purpose" value={form.purpose} onChange={update} options={['Football match', 'Training session', 'Birthday / private event', 'Corporate event']} /></div>
    <button disabled={isPending} className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 py-3.5 font-black text-slate-950 disabled:opacity-50">{isPending ? <span className="flex justify-center gap-2"><Loader2 className="w-5 animate-spin" />Sending request...</span> : <span className="flex justify-center gap-2"><Send className="w-5" />Request turf availability</span>}</button>
  </form>;
}
function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) { return <label className="block text-sm font-bold text-slate-200">{label}<input required className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500" {...props} /></label>; }
function Select({ label, options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: string[] }) { return <label className="block text-sm font-bold text-slate-200">{label}<select className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500" {...props}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>; }
