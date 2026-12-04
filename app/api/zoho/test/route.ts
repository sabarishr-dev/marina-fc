import { NextRequest, NextResponse } from 'next/server';
import { createZohoLead } from '@/lib/zoho/crm';

export async function GET(request: NextRequest) {
  try {
    // Attempt to make a harmless call using createZohoLead with a test/dummy lead.
    // However, to avoid polluting Zoho, we can fetch leads using getAccessToken directly, or create a dummy lead and catch the response.
    // Let's call a simple request to get leads if possible, or try to get access token to confirm CRM auth works.
    
    // We can also retrieve leads list or do a test request. Let's make an authenticated GET request to Leads module.
    // We will import getAccessToken by checking how it works. Since crm.ts doesn't export getAccessToken, let's use createZohoLead
    // with a mock name, or we can add a test function / export access token retrieval.
    // Let's create a temporary Lead with "Test Auth Please Ignore" and immediately check if it worked.
    // Or even better, let's add a test function or modify crm.ts slightly if needed, or simply make a test lead.
    // Let's make a test lead "Test Connection" with a unique email to avoid issues.
    
    const leadId = await createZohoLead({
      Last_Name: 'Test CRM Connection',
      Company: 'Marina FC Website Test Connection',
      Email: 'zoho-test-auth@marinafootballclub.in',
      Phone: '0000000000',
      Description: 'Temporary test lead to verify Zoho CRM API authorization.',
    });

    return NextResponse.json({
      success: true,
      message: 'Zoho CRM authentication successful. Test lead created.',
      lead_id: leadId,
    });
  } catch (error: any) {
    console.error('Zoho CRM test authentication failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Zoho CRM authentication failed',
        details: error.message || String(error),
      },
      { status: 502 }
    );
  }
}
