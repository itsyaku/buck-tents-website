// Form definitions, validation and the notification email for website enquiries.
// Kept free of Astro imports so it can be tested on its own with plain Node.

export type FormKind = 'project' | 'question' | 'blinds';

interface FieldDef { name: string; required?: boolean; max?: number; email?: boolean }

const contactName: FieldDef[] = [{ name: 'Name', required: true, max: 120 }];
const contact: FieldDef[] = [
  { name: 'Email', required: true, max: 200, email: true },
  { name: 'Phone', required: true, max: 40 },
];

export const forms: Record<FormKind, { title: string; fields: FieldDef[] }> = {
  project: {
    title: 'New project enquiry',
    fields: [
      { name: 'First name', required: true, max: 80 },
      { name: 'Last name', required: true, max: 80 },
      ...contact,
      { name: 'Located', max: 160 },
      { name: 'Build location', max: 160 },
      { name: 'Project type', required: true, max: 60 },
      { name: 'Customer type', required: true, max: 30 },
      { name: 'Tent of interest', max: 60 },
      { name: 'Number of tents', max: 40 },
      { name: 'Planned opening', max: 20 },
      { name: 'Message', max: 5000 },
    ],
  },
  question: {
    title: 'Question from the website',
    fields: [...contactName, ...contact, { name: 'Message', required: true, max: 5000 }],
  },
  blinds: {
    title: 'Outdoor blinds enquiry',
    fields: [...contactName, ...contact, { name: 'Area', max: 160 }, { name: 'Message', required: true, max: 5000 }],
  },
};

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

export type Parsed =
  | { ok: true; kind: FormKind; values: [string, string][]; email: string; who: string; page: string }
  | { ok: false; status: number; error: string; bot?: boolean };

/** Validate raw submitted fields against the whitelist for the given form. Unknown fields are dropped. */
export function parseEnquiry(raw: Record<string, unknown>): Parsed {
  const get = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string).replace(/\r\n?/g, '\n').trim() : '');
  if (get('_honey')) return { ok: false, status: 200, error: 'ok', bot: true };
  const kind = get('_form') as FormKind;
  const def = forms[kind];
  if (!def) return { ok: false, status: 400, error: 'Unknown form.' };

  const values: [string, string][] = [];
  for (const f of def.fields) {
    const v = get(f.name);
    if (f.required && !v) return { ok: false, status: 400, error: `Please fill in “${f.name}”.` };
    if (v.length > (f.max ?? 500)) return { ok: false, status: 400, error: `“${f.name}” is too long.` };
    if (f.email && v && !EMAIL_RE.test(v)) return { ok: false, status: 400, error: 'Please enter a valid email address.' };
    if (v) values.push([f.name, v]);
  }
  const page = get('_page').slice(0, 200);
  const who = get('Name') || [get('First name'), get('Last name')].filter(Boolean).join(' ');
  return { ok: true, kind, values, email: get('Email'), who, page };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 120);

/** Subject, HTML and plain-text bodies for the notification sent to Buck Tents. */
export function buildEmail(p: Extract<Parsed, { ok: true }>, siteUrl: string) {
  const title = forms[p.kind].title;
  const tent = p.values.find(([k]) => k === 'Tent of interest')?.[1];
  const subject = oneLine(`${title}: ${p.who}${tent ? ` (${tent})` : ''}`);
  const pageUrl = p.page ? new URL(p.page, siteUrl).href : '';

  const rows = p.values
    .map(([k, v]) => `<tr><th align="left" valign="top" style="padding:12px 16px 12px 0;border-bottom:1px solid #e6decd;font:600 11px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6c6b5b;white-space:nowrap">${esc(k)}</th><td style="padding:12px 0;border-bottom:1px solid #e6decd;font:15px/1.55 Arial,sans-serif;color:#17180f">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('');

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f3eee3">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#fbf9f4;border:1px solid #e6decd">
<tr><td style="padding:22px 28px;background:#17180f;font:600 12px/1 Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#cfab6a">Buck Tents website</td></tr>
<tr><td style="padding:28px 28px 8px"><h1 style="margin:0 0 6px;font:600 22px/1.25 Arial,sans-serif;color:#17180f">${esc(title)}</h1>
<p style="margin:0;font:14px/1.5 Arial,sans-serif;color:#6c6b5b">Reply to this email to answer ${esc(p.who || 'the sender')} directly.</p></td></tr>
<tr><td style="padding:12px 28px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr>
${pageUrl ? `<tr><td style="padding:16px 28px;border-top:1px solid #e6decd;font:12px/1.5 Arial,sans-serif;color:#6c6b5b">Sent from <a href="${esc(pageUrl)}" style="color:#5b5939">${esc(pageUrl)}</a></td></tr>` : ''}
</table></body></html>`;

  const text = [`${title}`, '', ...p.values.map(([k, v]) => `${k}: ${v}`), '', pageUrl ? `Sent from ${pageUrl}` : ''].join('\n').trim();
  return { subject, html, text };
}
