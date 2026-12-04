// POST /api/estimate — receives an estimate request and emails it to the business through Resend.
// The browser form sends JSON (with photo links from /api/estimate-photo); the no-JavaScript
// fallback posts a regular URL-encoded form and gets a plain thank-you page back.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required. From resend.com.
//   ESTIMATE_TO     inbox that receives requests. Default: redaxetreeservices@gmail.com
//   ESTIMATE_FROM   sender, on a domain verified in Resend, e.g. "Red Axe Website <estimates@redaxetreeservices.com>".
//                   Default: Resend's test sender, which only delivers to the Resend account's own email.
import { json } from './_lib/http.js';

const TO = process.env.ESTIMATE_TO || 'redaxetreeservices@gmail.com';
const FROM = process.env.ESTIMATE_FROM || 'Red Axe Website <onboarding@resend.dev>';

const LIMITS = { name: 120, phone: 40, email: 200, service: 80, location: 120, details: 5000, language: 20, page: 200, photos: 2000 };
const FIELDS = Object.keys(LIMITS);

const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

async function readBody(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return { data: await request.json(), html: false };
  const form = new URLSearchParams(await request.text());
  return { data: Object.fromEntries(form), html: true };
}

function thanksPage(ok) {
  const body = ok
    ? '<h1>Thank you!</h1><p>We received your request and will contact you soon.</p>'
    : '<h1>Your request didn’t go through.</h1><p>Please call us at (818) 809-5041.</p>';
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Red Axe Tree Services</title></head><body style="font-family:system-ui,sans-serif;max-width:560px;margin:15vh auto;padding:0 20px;line-height:1.6">${body}<p><a href="/">Back to the home page</a></p></body></html>`,
    { status: ok ? 200 : 500, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }
  );
}

export async function POST(request) {
  let parsed;
  try {
    parsed = await readBody(request);
  } catch {
    return json(400, { error: 'Invalid request' });
  }
  const { data, html } = parsed;
  const reply = (status, body) => (html ? thanksPage(status === 200) : json(status, body));

  // Honeypot: real visitors never fill this in. Pretend it worked so bots don't retry.
  if (clean(data['bot-field'], 200)) return reply(200, { ok: true });

  const f = Object.fromEntries(FIELDS.map((k) => [k, clean(data[k], LIMITS[k])]));
  const missing = [];
  if (!f.name) missing.push('name');
  if (!f.phone && !f.email) missing.push('phone or email');
  if (f.email && !emailOk(f.email)) missing.push('valid email');
  if (!f.service) missing.push('service');
  if (!f.location) missing.push('location');
  if (!f.details) missing.push('details');
  if (missing.length) return reply(400, { error: `Missing: ${missing.join(', ')}` });

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set: estimate request could not be emailed', { name: f.name, page: f.page });
    return reply(500, { error: 'Email is not configured' });
  }

  const rows = [
    ['Name', f.name],
    ['Phone', f.phone || '-'],
    ['Email', f.email || '-'],
    ['Service', f.service],
    ['Location', f.location],
    ['Language', f.language || '-'],
    ['Sent from', f.page || '-'],
  ];
  const photoLines = f.photos && f.photos !== 'none' ? f.photos.split('\n').filter(Boolean) : [];
  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Details:',
    f.details,
    '',
    `Photos: ${photoLines.length ? '\n' + photoLines.join('\n') : 'none'}`,
  ].join('\n');
  const linkify = (line) => (/^https:\/\/\S+$/.test(line) ? `<a href="${esc(line)}">${esc(line)}</a>` : esc(line));
  const htmlBody = `
    <h2 style="margin:0 0 12px">New estimate request</h2>
    <table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#555"><b>${k}</b></td><td>${esc(v)}</td></tr>`)
      .join('')}</table>
    <p><b>Details</b><br>${esc(f.details).replace(/\n/g, '<br>')}</p>
    <p><b>Photos</b><br>${photoLines.length ? photoLines.map(linkify).join('<br>') : 'none'}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      ...(f.email ? { reply_to: f.email } : {}),
      subject: `Estimate request: ${f.service} in ${f.location} (${f.name})`,
      text,
      html: htmlBody,
    }),
  }).catch((err) => ({ ok: false, status: 0, text: async () => String(err) }));

  if (!res.ok) {
    console.error('Resend failed', res.status, await res.text());
    return reply(502, { error: 'Email could not be sent' });
  }
  return reply(200, { ok: true });
}
