import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FORM_TO, FORM_FROM } from 'astro:env/server';
import { parseEnquiry, buildEmail } from '../../lib/enquiry';
import { site } from '../../data/site';

// Runs on demand as a Vercel Function; everything else on the site is static.
export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, redirect }) => {
  const type = request.headers.get('content-type') ?? '';
  const wantsJson = type.includes('application/json');

  let raw: Record<string, unknown> = {};
  try {
    if (wantsJson) raw = await request.json();
    else Object.assign(raw, Object.fromEntries(await request.formData()));
  } catch {
    return json({ ok: false, error: 'Could not read the form.' }, 400);
  }

  // Plain HTML form posts (visitors without JavaScript) get a page back instead of JSON.
  const reply = (ok: boolean, error?: string, status = 200) =>
    wantsJson ? json(ok ? { ok } : { ok, error }, status) : redirect(ok ? '/thank-you/' : `/thank-you/?error=1`, 303);

  const parsed = parseEnquiry(raw);
  if (!parsed.ok) return parsed.bot ? reply(true) : reply(false, parsed.error, parsed.status);

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('[enquiry] SMTP_HOST, SMTP_USER or SMTP_PASS is not set — enquiry not sent.');
    return reply(false, 'Email is not configured yet.', 503);
  }

  const mail = buildEmail(parsed, site.url);
  // Port 465 uses TLS from the start; 587 (or 25) starts plain and upgrades with STARTTLS.
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transport.sendMail({
      from: FORM_FROM,
      to: FORM_TO.split(',').map((s) => s.trim()).filter(Boolean),
      replyTo: parsed.email || undefined,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
  } catch (err) {
    console.error('[enquiry] SMTP error', err instanceof Error ? err.message : err);
    return reply(false, 'The message could not be sent.', 502);
  }
  return reply(true);
};
