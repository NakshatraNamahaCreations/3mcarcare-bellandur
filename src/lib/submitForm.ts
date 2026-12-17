// Sends a website form to the studio.
// - Static build (Hostinger): posts to Web3Forms, which emails the studio inbox.
//   The access key is public by design (it only allows sending to the inbox it was created for).
// - Server build (`next start`): posts to /api/enquiry, which emails via SMTP.
import { site } from './site';

const LABELS: Record<string, string> = {
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  service: 'Service',
  vehicle: 'Vehicle',
  date: 'Preferred date',
  vehicleType: 'Vehicle type',
  concern: 'Concern',
  location: 'Preferred location',
  message: 'Requirement',
  source: 'Form',
  page: 'Page',
};

export async function submitForm(formName: 'enquiry' | 'recommendation', data: Record<string, string>) {
  const { company = '', ...rest } = data;
  const payload: Record<string, string> = {
    source: formName,
    ...rest,
    page: typeof window !== 'undefined' ? window.location.pathname : '',
  };

  if (process.env.NEXT_PUBLIC_STATIC_EXPORT) {
    if (!site.web3formsKey) throw new Error('Email form is not configured');
    const fields: Record<string, string> = {};
    for (const [k, v] of Object.entries(payload)) if (v) fields[LABELS[k] ?? k] = v;

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: site.web3formsKey,
        subject: `New website enquiry: ${payload.service ?? payload.concern ?? 'Car care'} — ${payload.name}`,
        from_name: `3M Car Care ${site.location} Website`,
        botcheck: company,
        ...(payload.email ? { replyto: payload.email } : {}),
        ...fields,
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message ?? `Form submission failed (${res.status})`);
    return;
  }

  const res = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, company }),
  });
  if (!res.ok) throw new Error(`Form submission failed (${res.status})`);
}
