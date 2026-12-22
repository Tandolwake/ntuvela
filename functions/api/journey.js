// POST /api/journey: checks a Create My Journey enquiry and emails it to bookings@ through Resend.
// Secrets in Cloudflare Pages: RESEND_API_KEY (sending) and RECAPTCHA_SECRET_KEY (spam check; skipped until it is set).
// Never put either key in this repository.

const MAIL_TO = 'bookings@ntuvela.com';
const MAIL_FROM = 'NtuVela website <website@ntuvela.com>';
const MAX_BODY = 20000;
const MIN_SCORE = 0.3; // reCAPTCHA v3: 0 is surely a bot, 1 surely a person. Kept low so real guests get through.

const EXPERIENCES = {
  wild: 'Wild', roots: 'Roots', taste: 'Taste', luxe: 'Luxe', global: 'Global', retreat: 'Retreat',
  choose: 'Choose for me',
};
const PLACES = {
  'cape-town': 'Cape Town', winelands: 'The Winelands', hermanus: 'Hermanus and the Whale Coast',
  'garden-route': 'The Garden Route', addo: 'Addo Elephant Park', 'wild-coast': 'The Wild Coast',
  durban: 'Durban and the KwaZulu-Natal coast', isimangaliso: 'iSimangaliso and St Lucia',
  hluhluwe: 'Hluhluwe-iMfolozi', drakensberg: 'The Drakensberg', kruger: 'Kruger',
  panorama: 'The Panorama Route', johannesburg: 'Johannesburg and Soweto',
  pilanesberg: 'Pilanesberg and Sun City', namaqualand: 'Namaqualand in flower',
  'zulu-kingdom': 'The Zulu Kingdom', cederberg: 'The Cederberg and San rock art',
  'robben-island': 'Robben Island', suggest: 'Suggest for me',
};

const reply = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
});

// One line, no control characters (also keeps line breaks out of the subject and reply-to).
const line = (v, max) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
// Several lines allowed.
const block = (v, max) => (typeof v === 'string' ? v : '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max);
// Known values become their names on the page; an unknown value is kept, so a place added to the page later is never lost.
const names = (v, map) => [].concat(v ?? []).slice(0, 40)
  .map(k => line(k, 60)).filter(Boolean)
  .map(k => (Object.hasOwn(map, k) ? map[k] : k)).join(', ');
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// True when the visitor passes. If Google can't be reached the enquiry goes through: losing a guest is worse than one spam email.
async function human(secret, token, hostname) {
  if (typeof token !== 'string' || !token) return false;
  let v;
  try {
    const r = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`status ${r.status}`);
    v = await r.json();
  } catch (e) {
    console.error('reCAPTCHA could not be reached', String(e));
    return true;
  }
  const pass = v.success === true && v.action === 'journey' && v.hostname === hostname && v.score >= MIN_SCORE;
  if (!pass) console.warn('reCAPTCHA refused an enquiry', JSON.stringify({ success: v.success, action: v.action, hostname: v.hostname, score: v.score, errors: v['error-codes'] }));
  return pass;
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin) return reply(403, { ok: false, error: 'origin' });
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return reply(415, { ok: false, error: 'type' });

  let d;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return reply(413, { ok: false, error: 'too_long' });
    d = JSON.parse(raw);
  } catch { d = null; }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return reply(400, { ok: false, error: 'invalid' });

  // Hidden field that only bots fill in: answer as normal, send nothing.
  if (d.company_website) return reply(200, { ok: true });

  const name = line(d.name, 120), email = line(d.email, 254);
  if (!name || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return reply(422, { ok: false, error: 'fields' });

  if (!env.RESEND_API_KEY) return reply(503, { ok: false, error: 'not_set_up' });

  if (env.RECAPTCHA_SECRET_KEY && !(await human(env.RECAPTCHA_SECRET_KEY, d.recaptcha, new URL(request.url).hostname))) {
    return reply(403, { ok: false, error: 'captcha' });
  }

  const rows = [
    ['Name', name],
    ['Email', email],
    ['WhatsApp or phone', line(d.phone, 60)],
    ['Travelling from', line(d.country, 100)],
    ['Would love to do', names(d.experience, EXPERIENCES)],
    ['Places', names(d.place, PLACES)],
    ["Who's travelling", line(d.who, 60)],
    ['School, university or company', line(d.organisation, 160)],
    ['Roughly when', line(d.when, 60)],
    ['For how long', line(d.length, 60)],
    ['Message', block(d.message, 5000)],
  ].filter(([, v]) => v);

  const text = 'New enquiry from the Create My Journey form.\nReply to this email to answer the guest directly.\n\n'
    + rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222">'
    + '<p>New enquiry from the Create My Journey form.<br>Reply to this email to answer the guest directly.</p>'
    + '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">'
    + rows.map(([k, v]) => `<tr><th align="left" valign="top" style="padding:8px 24px 8px 0;border-top:1px solid #ddd">${esc(k)}</th>`
      + `<td valign="top" style="padding:8px 0;border-top:1px solid #ddd">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')
    + '</table></div>';

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: MAIL_FROM, to: [MAIL_TO], reply_to: email, subject: `New journey enquiry from ${name}`, text, html }),
    });
    if (!r.ok) { console.error('Resend refused the enquiry', r.status, await r.text()); return reply(502, { ok: false, error: 'send' }); }
  } catch (e) {
    console.error('Resend could not be reached', String(e));
    return reply(502, { ok: false, error: 'send' });
  }
  return reply(200, { ok: true });
}
