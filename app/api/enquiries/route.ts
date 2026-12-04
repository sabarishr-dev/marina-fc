import { NextRequest, NextResponse } from 'next/server';
import { createZohoLead } from '@/lib/zoho/crm';
import { sanitizeEnquiryInput, validateEnquiry } from '@/lib/validation/enquiry';

export async function POST(request: NextRequest) {
  try {
    const payload = sanitizeEnquiryInput(await request.json().catch(() => ({})));
    const validation = validateEnquiry(payload);
    if (!validation.isValid) {
      return NextResponse.json({ error: 'Invalid enquiry data.', details: validation.errors }, { status: 400 });
    }

    const leadId = await createZohoLead({
      Last_Name: payload.name,
      Company: 'Marina Football Club Website',
      Email: payload.email,
      Phone: payload.phone,
      Description: ['Submission type: General enquiry', `Subject: ${payload.subject}`, `Message: ${payload.message}`].join('\n'),
    });
    return NextResponse.json({ success: true, id: leadId }, { status: 201 });
  } catch (error) {
    console.error('Zoho enquiry submission failed:', error);
    return NextResponse.json({ error: 'Unable to submit your enquiry right now. Please try again.' }, { status: 502 });
  }
}
