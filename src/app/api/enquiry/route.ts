import nodemailer from 'nodemailer';

// Receives enquiries from the website forms and emails them to the studio.
// Configure in .env.local: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO (optional ENQUIRY_FROM).

const FIELDS: Record<string, string> = {
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  service: 'Service',
  vehicle: 'Vehicle',
  date: 'Preferred date',
  vehicleType: 'Vehicle type',
  concern: 'Concern',
  message: 'Requirement',
  source: 'Form',
};

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot filled in: silently accept so bots don't retry.
  if (typeof body.company === 'string' && body.company) return Response.json({ ok: true });

  const data: Record<string, string> = {};
  for (const key of Object.keys(FIELDS)) {
    const v = body[key];
    if (typeof v === 'string' && v.trim()) data[key] = v.trim().slice(0, 2000);
  }

  if (!data.name || !data.phone) {
    return Response.json({ error: 'Name and phone number are required' }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO) {
    console.error('[enquiry] SMTP is not configured; enquiry not delivered:', data);
    return Response.json({ error: 'Email delivery is not configured' }, { status: 503 });
  }

  const rows = Object.entries(data).map(([k, v]) => [FIELDS[k], v] as const);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 465),
    secure: Number(SMTP_PORT ?? 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: ENQUIRY_FROM ?? `3M Car Care Bellandur Website <${SMTP_USER}>`,
      to: ENQUIRY_TO,
      replyTo: data.email,
      subject: `New enquiry: ${data.service ?? data.concern ?? 'Car care'} — ${data.name}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<h2>New website enquiry — 3M Car Care Studio Bellandur</h2><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`)
        .join('')}</table>`,
    });
  } catch (err) {
    console.error('[enquiry] send failed', err);
    return Response.json({ error: 'Could not send enquiry' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
