'use client';

import React, { useState, useTransition } from 'react';
import { validateRegistration, RegistrationInput } from '@/lib/validation/registration';
import { submitRegistrationToCrm } from '@/lib/crm/service';
import { CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react';
import { ACADEMY_PROGRAMS } from '@/lib/data/programs';

interface RegistrationFormProps {
  initialProgram?: string;
}

function calculateAge(dateOfBirth: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) return 0;

  const [year, month, day] = dateOfBirth.split('-').map(Number);
  const today = new Date();
  let age = today.getFullYear() - year;
  const birthdayHasOccurred = today.getMonth() > month - 1
    || (today.getMonth() === month - 1 && today.getDate() >= day);

  if (!birthdayHasOccurred) age -= 1;
  return age >= 0 ? age : 0;
}

export default function RegistrationForm({ initialProgram = '' }: RegistrationFormProps) {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<RegistrationInput>({
    player_name: '',
    date_of_birth: '',
    age: 0,
    gender: 'Male',
    guardian_name: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    program: initialProgram || 'Foundation Program',
    experience: 'Beginner (First time)',
    preferred_time: 'Batch 1 (Mon, Wed, Fri) | Under 8 (4:30 PM - 5:30 PM)',
    medical_notes: '',
    source: 'Social Media',
    message: '',
    consent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (name === 'date_of_birth') {
      setFormData((prev) => ({ ...prev, date_of_birth: value, age: calculateAge(value) }));
    } else if (name === 'age') {
      setFormData((prev) => ({ ...prev, age: Number(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (name === 'date_of_birth' && errors.age) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.age;
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateRegistration(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      // Scroll to first error element
      const firstErrorKey = Object.keys(validation.errors)[0];
      const errorElement = document.getElementById(`field-${firstErrorKey}`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    startTransition(async () => {
      try {
        const res = await submitRegistrationToCrm({
          player_name: formData.player_name.trim(),
          date_of_birth: formData.date_of_birth,
          age: Number(formData.age),
          gender: formData.gender,
          guardian_name: formData.guardian_name.trim(),
          phone: formData.phone.trim(),
          whatsapp: (formData.whatsapp || formData.phone).trim(),
          email: formData.email.trim(),
          address: formData.address.trim(),
          program: formData.program,
          experience: formData.experience,
          preferred_time: formData.preferred_time,
          medical_notes: formData.medical_notes?.trim() || undefined,
          source: formData.source || undefined,
          message: formData.message?.trim() || undefined,
          consent: formData.consent,
        });

        if (res.success) {
          setSubmitted(true);
        } else {
          if (res.fieldErrors) {
            setErrors(res.fieldErrors);
          }
          setServerError(res.error || 'Failed to submit registration. Please try again.');
        }
      } catch (err) {
        console.error('Registration submit error:', err);
        setServerError('An unexpected error occurred. Please try again.');
      }
    });
  };

  if (submitted) {
    return (
      <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl shadow-emerald-500/10 animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 stroke-[2.5]" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
          Registration Submitted!
        </h3>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">
          Thank you for registering. Our academy team will contact you shortly to confirm your trial slot and provide session details.
        </p>
        <div className="mt-8 pt-6 border-t border-slate-800 flex justify-center">
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData((prev) => ({ ...prev, player_name: '', guardian_name: '', email: '', phone: '' }));
            }}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
          >
            Submit Another Registration
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} method="post" noValidate className="space-y-8 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
      {serverError && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Section 1: Player Information */}
      <div>
        <h3 className="text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
          <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-black">1</span>
          Player Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Player Name */}
          <div id="field-player_name" className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Player Full Name <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              name="player_name"
              value={formData.player_name}
              onChange={handleChange}
              placeholder="e.g. Mateo Hernandez"
              className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                errors.player_name ? 'border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.player_name && <p className="mt-1 text-xs text-rose-400">{errors.player_name}</p>}
          </div>

          {/* Date of Birth */}
          <div id="field-date_of_birth">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Date of Birth <span className="text-emerald-400">*</span>
            </label>
            <input
              type="date"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              max={new Date().toISOString().slice(0, 10)}
              className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                errors.date_of_birth ? 'border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.date_of_birth && <p className="mt-1 text-xs text-rose-400">{errors.date_of_birth}</p>}
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-2 gap-3">
            <div id="field-age">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Age <span className="text-emerald-400">*</span>
              </label>
              <input
                type="number"
                name="age"
                min="4"
                max="25"
                value={formData.age}
                readOnly
                aria-describedby="age-help"
                className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                  errors.age ? 'border-rose-500' : 'border-slate-800'
                }`}
              />
              <p id="age-help" className="mt-1 text-[11px] text-slate-500">Calculated automatically from date of birth.</p>
              {errors.age && <p className="mt-1 text-xs text-rose-400">{errors.age}</p>}
            </div>

            <div id="field-gender">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Gender <span className="text-emerald-400">*</span>
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Parent / Guardian Contact Details */}
      <div>
        <h3 className="text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
          <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-black">2</span>
          Parent / Guardian Contact
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Guardian Name */}
          <div id="field-guardian_name" className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Parent / Guardian Full Name <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              name="guardian_name"
              value={formData.guardian_name}
              onChange={handleChange}
              placeholder="e.g. Sofia Hernandez"
              className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                errors.guardian_name ? 'border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.guardian_name && <p className="mt-1 text-xs text-rose-400">{errors.guardian_name}</p>}
          </div>

          {/* Email */}
          <div id="field-email">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Email Address <span className="text-emerald-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. guardian@example.com"
              className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                errors.email ? 'border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div id="field-phone">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Phone Number <span className="text-emerald-400">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +1 555-019-2831"
              className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                errors.phone ? 'border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
          </div>

          {/* WhatsApp */}
          <div id="field-whatsapp">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              WhatsApp Number (Optional, for trial updates)
            </label>
            <input
              type="tel"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="Same as phone or enter separate number"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
            {errors.whatsapp && <p className="mt-1 text-xs text-rose-400">{errors.whatsapp}</p>}
          </div>

          {/* Address */}
          <div id="field-address" className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Residential Address <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="e.g. 428 Oakwood Ave, Cityville"
              className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm ${
                errors.address ? 'border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.address && <p className="mt-1 text-xs text-rose-400">{errors.address}</p>}
          </div>
        </div>
      </div>

      {/* Section 3: Football Preferences & History */}
      <div>
        <h3 className="text-lg font-bold text-white uppercase tracking-wide flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
          <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-black">3</span>
          Program & Football History
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Preferred Training Program */}
          <div id="field-program">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Preferred Training Program <span className="text-emerald-400">*</span>
            </label>
            <select
              name="program"
              value={formData.program}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              {ACADEMY_PROGRAMS.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title} ({p.ageGroup})
                </option>
              ))}
            </select>
          </div>

          {/* Previous Football Experience */}
          <div id="field-experience">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Previous Football Experience <span className="text-emerald-400">*</span>
            </label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              <option value="Beginner (First time)">Beginner (First time playing)</option>
              <option value="Recreational (School / Park play)">Recreational (School / Local park)</option>
              <option value="Intermediate (2-3 years club play)">Intermediate (2-3 years club play)</option>
              <option value="Advanced (4+ years competitive league)">Advanced (4+ years competitive league)</option>
              <option value="Competitive / Academy level">Competitive / Academy trial level</option>
            </select>
          </div>

          {/* Preferred Time Slot */}
          <div id="field-preferred_time">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Preferred Batch & Time Slot <span className="text-emerald-400">*</span>
            </label>
            <select
              name="preferred_time"
              value={formData.preferred_time}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              <optgroup label="Batch 1: Monday, Wednesday, Friday">
                <option value="Batch 1 (Mon, Wed, Fri) | Under 8 (4:30 PM - 5:30 PM)">
                  Batch 1 (Mon/Wed/Fri) | Under 8 (4:30 PM - 5:30 PM)
                </option>
                <option value="Batch 1 (Mon, Wed, Fri) | Under 10 (5:30 PM - 6:30 PM)">
                  Batch 1 (Mon/Wed/Fri) | Under 10 (5:30 PM - 6:30 PM)
                </option>
                <option value="Batch 1 (Mon, Wed, Fri) | Under 12 to 16 (6:30 PM - 7:30 PM)">
                  Batch 1 (Mon/Wed/Fri) | Under 12 to 16 (6:30 PM - 7:30 PM)
                </option>
              </optgroup>
              <optgroup label="Batch 2: Tuesday, Thursday, Friday">
                <option value="Batch 2 (Tue, Thu, Fri) | Under 8 (4:30 PM - 5:30 PM)">
                  Batch 2 (Tue/Thu/Fri) | Under 8 (4:30 PM - 5:30 PM)
                </option>
                <option value="Batch 2 (Tue, Thu, Fri) | Under 10 (5:30 PM - 6:30 PM)">
                  Batch 2 (Tue/Thu/Fri) | Under 10 (5:30 PM - 6:30 PM)
                </option>
                <option value="Batch 2 (Tue, Thu, Fri) | Under 12 to 16 (6:30 PM - 7:30 PM)">
                  Batch 2 (Tue/Thu/Fri) | Under 12 to 16 (6:30 PM - 7:30 PM)
                </option>
              </optgroup>
              <optgroup label="Batch 3: Saturday & Sunday Only">
                <option value="Batch 3 (Sat & Sun) | Under 8 (4:30 PM - 5:30 PM)">
                  Batch 3 (Sat/Sun) | Under 8 (4:30 PM - 5:30 PM)
                </option>
                <option value="Batch 3 (Sat & Sun) | Under 10 (5:30 PM - 6:30 PM)">
                  Batch 3 (Sat/Sun) | Under 10 (5:30 PM - 6:30 PM)
                </option>
                <option value="Batch 3 (Sat & Sun) | Under 12 to 16 (6:30 PM - 7:30 PM)">
                  Batch 3 (Sat/Sun) | Under 12 to 16 (6:30 PM - 7:30 PM)
                </option>
              </optgroup>
            </select>
          </div>

          {/* Medical Notes */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Medical Notes / Allergies / Pre-existing Conditions (Optional)
            </label>
            <input
              type="text"
              name="medical_notes"
              value={formData.medical_notes}
              onChange={handleChange}
              placeholder="e.g. Mild asthma, peanut allergy, sports glasses worn"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          {/* Source */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              How did you hear about us?
            </label>
            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              <option value="Social Media">Social Media (Instagram/Facebook)</option>
              <option value="Google Search">Google Search</option>
              <option value="Friend Recommendation">Friend / Parent Recommendation</option>
              <option value="Coach Referral">Coach Referral</option>
              <option value="Academy Flyer">Flyer / Poster</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Additional Message */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Additional Notes / Requests (Optional)
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="Any specific goals, preferred position, or questions for our head coach..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Section 4: Consent & Submission */}
      <div id="field-consent" className="pt-4 border-t border-slate-800 space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="mt-1 w-4 h-4 rounded bg-slate-950 border-slate-800 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-slate-900"
          />
          <span className="text-xs text-slate-300 leading-relaxed">
            I agree to be contacted by the Marina Football Club team regarding registration, trial scheduling, and academy training updates. <span className="text-emerald-400">*</span>
          </span>
        </label>
        {errors.consent && <p className="text-xs text-rose-400">{errors.consent}</p>}

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 rounded-xl font-extrabold text-slate-950 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 text-base disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Submitting Registration...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Complete Player Registration</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
