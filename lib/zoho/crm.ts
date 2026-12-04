type ZohoLead = {
  Last_Name: string;
  Company: string;
  Email: string;
  Phone: string;
  Description: string;
};

type ZohoTokenResponse = {
  access_token?: string;
  api_domain?: string;
  error?: string;
};

type ZohoCreateResponse = {
  data?: Array<{
    details?: { id?: string };
    message?: string;
    status?: string;
  }>;
};

let tokenCache: { value: string; expiresAt: number; apiDomain: string } | null = null;

function getRequiredEnvironment(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} environment variable.`);
  return value;
}

async function getAccessToken() {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) return tokenCache;

  const response = await fetch(`${getRequiredEnvironment('ZOHO_ACCOUNTS_URL')}/oauth/v2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: getRequiredEnvironment('ZOHO_CLIENT_ID'),
      client_secret: getRequiredEnvironment('ZOHO_CLIENT_SECRET'),
      refresh_token: getRequiredEnvironment('ZOHO_REFRESH_TOKEN'),
    }),
    cache: 'no-store',
  });
  const payload = (await response.json().catch(() => ({}))) as ZohoTokenResponse;
  if (!response.ok || !payload.access_token) throw new Error(payload.error || 'Unable to authenticate with Zoho CRM.');

  tokenCache = {
    value: payload.access_token,
    expiresAt: Date.now() + 55 * 60 * 1000,
    apiDomain: payload.api_domain || getRequiredEnvironment('ZOHO_API_DOMAIN'),
  };
  return tokenCache;
}

export async function createZohoLead(lead: ZohoLead): Promise<string> {
  const token = await getAccessToken();
  const response = await fetch(`${token.apiDomain}/crm/v8/Leads`, {
    method: 'POST',
    headers: { Authorization: `Zoho-oauthtoken ${token.value}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: [lead] }),
    cache: 'no-store',
  });
  const payload = (await response.json().catch(() => ({}))) as ZohoCreateResponse;
  const result = payload.data?.[0];
  if (!response.ok || result?.status !== 'success' || !result.details?.id) {
    throw new Error(result?.message || 'Zoho CRM could not create the lead.');
  }
  return result.details.id;
}
