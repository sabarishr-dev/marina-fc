import type { EnquiryInput } from '@/lib/validation/enquiry';
import type { RegistrationInput } from '@/lib/validation/registration';

type SubmissionResult = { success: boolean; id: string; error?: string; fieldErrors?: Record<string, string> };

async function submit(path: string, data: unknown): Promise<SubmissionResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch(path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), cache: 'no-store', signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        id: '',
        error: payload.error || 'Unable to send your details. Please try again.',
        fieldErrors: payload.details,
      };
    }
    return { success: true, id: payload.id || '' };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    return { success: false, id: '', error: timedOut ? 'Request timed out. Please try again.' : 'Unable to send your details. Please try again.' };
  } finally {
    clearTimeout(timeoutId);
  }
}

export function submitRegistrationToCrm(data: RegistrationInput) {
  return submit('/api/registrations', data);
}

export function submitEnquiryToCrm(data: EnquiryInput) {
  return submit('/api/enquiries', data);
}
