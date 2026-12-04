export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

function sanitizeText(value?: string): string {
  return (value ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeEnquiryInput(data: Partial<EnquiryInput>): EnquiryInput {
  return {
    name: sanitizeText(data.name),
    phone: sanitizeText(data.phone),
    email: sanitizeText(data.email).toLowerCase(),
    subject: sanitizeText(data.subject),
    message: sanitizeText(data.message),
  };
}

export function validateEnquiry(data: Partial<EnquiryInput>): ValidationResult {
  const normalized = sanitizeEnquiryInput(data);
  const errors: Record<string, string> = {};

  if (!normalized.name || normalized.name.length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{7,15}$/;
  if (!normalized.phone || !phoneRegex.test(normalized.phone)) {
    errors.phone = 'Please provide a valid phone number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!normalized.email || !emailRegex.test(normalized.email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!normalized.subject || normalized.subject.length < 3) {
    errors.subject = 'Subject line is required (at least 3 characters).';
  }

  if (!normalized.message || normalized.message.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  } else if (normalized.message.length > 2000) {
    errors.message = 'Message length cannot exceed 2000 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
