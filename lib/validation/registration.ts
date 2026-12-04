export interface RegistrationInput {
  player_name: string;
  date_of_birth: string;
  age: number;
  gender: string;
  guardian_name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  program: string;
  experience: string;
  preferred_time: string;
  medical_notes?: string;
  source?: string;
  message?: string;
  consent: boolean;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateRegistration(data: Partial<RegistrationInput>): ValidationResult {
  const errors: Record<string, string> = {};

  // Player Name
  if (!data.player_name || data.player_name.trim().length < 2) {
    errors.player_name = 'Player full name must be at least 2 characters.';
  } else if (data.player_name.length > 100) {
    errors.player_name = 'Player name cannot exceed 100 characters.';
  }

  // Date of Birth
  if (!data.date_of_birth) {
    errors.date_of_birth = 'Date of birth is required.';
  } else {
    const parsedDate = new Date(`${data.date_of_birth}T00:00:00`);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate > new Date()) {
      errors.date_of_birth = 'Please select a valid date of birth in the past.';
    }
  }

  // Age validation
  if (!data.age || isNaN(Number(data.age)) || Number(data.age) < 4 || Number(data.age) > 25) {
    errors.age = 'Valid age between 4 and 25 is required.';
  }

  // Gender
  if (!data.gender) {
    errors.gender = 'Gender selection is required.';
  }

  // Guardian Name
  if (!data.guardian_name || data.guardian_name.trim().length < 2) {
    errors.guardian_name = 'Parent / Guardian name is required.';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  // Phone validation
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{7,15}$/;
  if (!data.phone || !phoneRegex.test(data.phone.trim())) {
    errors.phone = 'Please provide a valid phone number (at least 7 digits).';
  }

  // WhatsApp validation
  if (data.whatsapp && !phoneRegex.test(data.whatsapp.trim())) {
    errors.whatsapp = 'Please provide a valid WhatsApp phone number.';
  }

  // Address
  if (!data.address || data.address.trim().length < 5) {
    errors.address = 'Please enter a complete address.';
  }

  // Program selection
  if (!data.program) {
    errors.program = 'Preferred training program selection is required.';
  }

  // Previous Football Experience
  if (!data.experience) {
    errors.experience = 'Please select previous football experience level.';
  }

  // Preferred Time
  if (!data.preferred_time) {
    errors.preferred_time = 'Please select preferred training time slot.';
  }

  // Consent checkbox
  if (!data.consent) {
    errors.consent = 'You must agree to be contacted by the academy to submit registration.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
