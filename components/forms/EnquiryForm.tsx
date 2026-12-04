'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { sanitizeEnquiryInput, validateEnquiry, EnquiryInput } from '@/lib/validation/enquiry';
import { submitEnquiryToCrm } from '@/lib/crm/service';
import { CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react';

export default function EnquiryForm() {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<EnquiryInput>({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const submitEnquiry = async (data: EnquiryInput) => {
    try {
      const res = await submitEnquiryToCrm({
        name: data.name,
        phone: data.phone,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });

      if (res.success) {
        setSubmitted(true);
      } else {
        setServerError(res.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch (err) {
      console.error('Enquiry submit error:', err);
      setServerError('An unexpected error occurred. Please try again.');
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const queryData: EnquiryInput = {
      name: params.get('name') ?? '',
      phone: params.get('phone') ?? '',
      email: params.get('email') ?? '',
      subject: params.get('subject') ?? '',
      message: params.get('message') ?? '',
    };

    const hasQueryPayload = Object.values(queryData).some((value) => value.trim().length > 0);
    if (!hasQueryPayload) {
      return;
    }

    const sanitizedData = sanitizeEnquiryInput(queryData);
    const updateTimer = window.setTimeout(() => {
      setFormData((prev) => ({ ...prev, ...sanitizedData }));
    }, 0);

    // Clean up the URL search parameters to keep the address bar clean
    const cleanedUrl = new URL(window.location.href);
    ['name', 'phone', 'email', 'subject', 'message'].forEach((key) => cleanedUrl.searchParams.delete(key));
    window.history.replaceState({}, '', `${cleanedUrl.pathname}${cleanedUrl.search}`);

    return () => window.clearTimeout(updateTimer);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const sanitizedData = sanitizeEnquiryInput(formData);
    const validation = validateEnquiry(sanitizedData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setFormData((prev) => ({ ...prev, ...sanitizedData }));

    startTransition(() => {
      void submitEnquiry(sanitizedData);
    });
  };

  if (submitted) {
    return (
      <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 text-center shadow-2xl shadow-emerald-500/10 animate-in fade-in duration-300">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 stroke-[2.5]" />
        </div>
        <h3 className="text-xl font-bold text-white uppercase tracking-tight">
          Enquiry Received!
        </h3>
        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
          Thank you for reaching out to Marina Football Club. Our administrative staff will review your message and respond within 24 hours.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
          }}
          className="mt-6 px-5 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} method="post" className="space-y-5 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
      {serverError && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
          Full Name <span className="text-emerald-400">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Michael Chang"
          className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
            errors.name ? 'border-rose-500' : 'border-slate-800'
          }`}
        />
        {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            Phone Number <span className="text-emerald-400">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. +1 555-014-9988"
            className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
              errors.phone ? 'border-rose-500' : 'border-slate-800'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            Email Address <span className="text-emerald-400">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. m.chang@example.com"
            className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
              errors.email ? 'border-rose-500' : 'border-slate-800'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
          Subject <span className="text-emerald-400">*</span>
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g. Summer Camp Schedule & Pricing"
          className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
            errors.subject ? 'border-rose-500' : 'border-slate-800'
          }`}
        />
        {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
          Message <span className="text-emerald-400">*</span>
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Please describe your question or inquiry in detail..."
          className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
            errors.message ? 'border-rose-500' : 'border-slate-800'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit General Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
