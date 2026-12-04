import { NextRequest, NextResponse } from 'next/server';
import { createZohoLead } from '@/lib/zoho/crm';
import { validateRegistration } from '@/lib/validation/registration';

function text(value: unknown): string {
  return String(value ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const validation = validateRegistration(body);
    if (!validation.isValid) {
      return NextResponse.json({ error: 'Invalid registration data.', details: validation.errors }, { status: 400 });
    }

    const leadId = await createZohoLead({
      Last_Name: text(body.guardian_name),
      Company: 'Marina Football Club Website',
      Email: text(body.email).toLowerCase(),
      Phone: text(body.phone),
      Description: [
        'Submission type: Player registration',
        `Player name: ${text(body.player_name)}`,
        `Date of birth: ${text(body.date_of_birth)}`,
        `Age: ${text(body.age)}`,
        `Gender: ${text(body.gender)}`,
        `Guardian name: ${text(body.guardian_name)}`,
        `WhatsApp: ${text(body.whatsapp || body.phone)}`,
        `Address: ${text(body.address)}`,
        `Program: ${text(body.program)}`,
        `Experience: ${text(body.experience)}`,
        `Preferred time: ${text(body.preferred_time)}`,
        `Medical notes: ${text(body.medical_notes) || 'None provided'}`,
        `Source: ${text(body.source) || 'Website'}`,
        `Message: ${text(body.message) || 'None provided'}`,
        'Consent to contact: Yes',
      ].join('\n'),
    });
    return NextResponse.json({ success: true, id: leadId }, { status: 201 });
  } catch (error) {
    console.error('Zoho registration submission failed:', error);
    return NextResponse.json({ error: 'Unable to submit your registration right now. Please try again.' }, { status: 502 });
  }
}
