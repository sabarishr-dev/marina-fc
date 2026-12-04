import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/utils/whatsapp';

export const metadata = {
  title: 'Contact Us & Enquiries | Marina Football Club',
  description: 'Get in touch with Marina Football Club. Send an enquiry or chat directly via WhatsApp.',
};

export default function ContactPage() {
  const whatsappUrl = generateWhatsAppLink(
    '+919176127400',
    'Hello Marina Football Club, I would like to inquire about training programs.'
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Header Hero */}
        <section className="py-12 bg-slate-900 border-b border-slate-800 text-center relative overflow-hidden mb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
              Get In Touch
            </span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 uppercase tracking-tight text-white">
              Contact & <span className="text-emerald-400">Enquiries</span>
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Have questions about academy programs, partner schools, match exposure, or training schedules? Send us a message.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Details & WhatsApp Quick CTA */}
            <div className="space-y-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-xl font-extrabold text-white uppercase tracking-tight border-b border-slate-800 pb-3">
                  Academy Contact Info
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Main Headquarters</p>
                      <a href="https://maps.app.goo.gl/Wmf6WbCuUnyddrYYA" target="_blank" rel="noreferrer" className="font-semibold text-white hover:text-emerald-400 transition-colors block mt-0.5">
                        Marina Football Club
                      </a>
                      <p className="text-slate-400 text-xs">Chennai, Tamil Nadu</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Phone Desk</p>
                      <a href="tel:+919176127400" className="font-semibold text-white hover:text-emerald-400 transition-colors block mt-0.5">
                        +91 9176127400
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Email Inbox</p>
                      <a href="mailto:support@marinafootballclub.com" className="font-semibold text-white hover:text-emerald-400 transition-colors block mt-0.5">
                        support@marinafootballclub.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Office Hours</p>
                      <p className="font-semibold text-white mt-0.5">Mon - Sat: 8:00 AM – 7:00 PM</p>
                      <p className="text-slate-400 text-xs">Sunday: Matches & Events Only</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Action Box */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/40 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Need Quick Answers?</h4>
                <p className="text-xs text-slate-300">
                  Chat directly with our administrative team on WhatsApp for instant assistance.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-xs font-black bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* General Enquiry Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-6">
                Send an Online Enquiry
              </h2>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
