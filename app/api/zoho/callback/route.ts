import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
      return new NextResponse(
        `<html>
          <body style="font-family: sans-serif; padding: 2rem; background: #fafafa; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <h2 style="color: #dc2626;">Authorization Failed</h2>
              <p>Missing authorization code from Zoho CRM callback.</p>
            </div>
          </body>
        </html>`,
        { status: 400, headers: { 'Content-Type': 'text/html' } }
      );
    }

    const clientId = process.env.ZOHO_CLIENT_ID;
    const clientSecret = process.env.ZOHO_CLIENT_SECRET;
    const redirectUri = process.env.ZOHO_REDIRECT_URI;
    const accountsUrl = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.in';

    if (!clientId || !clientSecret || !redirectUri) {
      return new NextResponse(
        `<html>
          <body style="font-family: sans-serif; padding: 2rem; background: #fafafa; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <h2 style="color: #dc2626;">Configuration Error</h2>
              <p>Missing required environment variables on the server. Please check ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, and ZOHO_REDIRECT_URI.</p>
            </div>
          </body>
        </html>`,
        { status: 500, headers: { 'Content-Type': 'text/html' } }
      );
    }

    // Exchange code for token
    const tokenResponse = await fetch(`${accountsUrl}/oauth/v2/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        code: code,
      }),
      cache: 'no-store',
    });

    const data = await tokenResponse.json().catch(() => ({}));

    if (!tokenResponse.ok || data.error) {
      const errorMsg = data.error || 'Failed to exchange authorization code.';
      return new NextResponse(
        `<html>
          <body style="font-family: sans-serif; padding: 2rem; background: #fafafa; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <h2 style="color: #dc2626;">OAuth Token Exchange Failed</h2>
              <p>Error details: ${String(errorMsg)}</p>
            </div>
          </body>
        </html>`,
        { status: 400, headers: { 'Content-Type': 'text/html' } }
      );
    }

    // Successfully exchanged code
    const refreshToken = data.refresh_token;
    const apiDomain = data.api_domain;

    return new NextResponse(
      `<html>
        <body style="font-family: sans-serif; padding: 2rem; background: #fafafa; color: #333;">
          <div style="max-width: 650px; margin: 2rem auto; background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);">
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #16a34a; margin-bottom: 1rem;">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              <h2 style="margin: 0; font-size: 1.5rem;">Zoho CRM Connected Successfully</h2>
            </div>
            <p style="font-size: 1rem; color: #4b5563; line-height: 1.6;">
              The authorization code was successfully exchanged. Below is your <strong>Refresh Token</strong> and <strong>API Domain</strong>. Copy these securely and configure them in your server/Vercel environment variables.
            </p>
            
            <div style="margin-top: 1.5rem; background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem;">
              <div style="margin-bottom: 1rem;">
                <label style="display: block; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #6b7280; margin-bottom: 0.25rem;">ZOHO_REFRESH_TOKEN</label>
                <code style="font-family: monospace; background: white; padding: 0.5rem; border-radius: 4px; display: block; border: 1px solid #d1d5db; word-break: break-all; font-size: 0.9rem;">${refreshToken || 'No refresh token returned. (Ensure you requested access_type=offline and that this is the first authorization, or revoke existing consent first.)'}</code>
              </div>
              <div>
                <label style="display: block; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #6b7280; margin-bottom: 0.25rem;">ZOHO_API_DOMAIN</label>
                <code style="font-family: monospace; background: white; padding: 0.5rem; border-radius: 4px; display: block; border: 1px solid #d1d5db; word-break: break-all; font-size: 0.9rem;">${apiDomain || 'https://www.zohoapis.in'}</code>
              </div>
            </div>
            
            <div style="margin-top: 1.5rem; font-size: 0.85rem; color: #6b7280; line-height: 1.5;">
              <strong>Note:</strong> Zoho only sends the <code>refresh_token</code> on the <em>first</em> authorization consent prompt. If you need to regenerate it, you may need to revoke the app access in your Zoho Accounts directory or add <code>prompt=consent</code> to your authorization URL.
            </div>
          </div>
        </body>
      </html>`,
      { status: 200, headers: { 'Content-Type': 'text/html' } }
    );
  } catch (error) {
    console.error('Zoho OAuth callback error:', error);
    return new NextResponse(
      `<html>
        <body style="font-family: sans-serif; padding: 2rem; background: #fafafa; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #dc2626;">Internal Server Error</h2>
            <p>An unexpected error occurred during OAuth token callback processing.</p>
          </div>
        </body>
      </html>`,
      { status: 500, headers: { 'Content-Type': 'text/html' } }
    );
  }
}
