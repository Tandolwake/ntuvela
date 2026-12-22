// POST /api/journey: checks a Create My Journey enquiry and emails it to bookings@ through Resend.
// Secrets in Cloudflare Pages: RESEND_API_KEY (sending) and RECAPTCHA_SECRET_KEY (spam check; skipped until it is set).
// Never put either key in this repository.

const MAIL_TO = 'bookings@ntuvela.com';
const MAIL_FROM = 'NtuVela website <website@ntuvela.com>';
const GUEST_FROM = 'NtuVela Travel and Tours <bookings@ntuvela.com>';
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

const send = (key, mail) => fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(mail),
});

// One line per Collection choice; the first choice also picks the photo at the top.
const SCENES = {
  wild: ["There's a moment in the bush, just before sunrise, when everything goes quiet. We hope you get to hear it.", 'A safari vehicle on the plains at sunset, with a lion walking past'],
  roots: ['The stories that stay with you here are the ones told by the people who live them.', 'Green hills and homesteads seen from above'],
  taste: ['Come hungry. The best conversations in this country tend to happen around a table.', 'Vineyards below a mountain'],
  luxe: ["We hope you're ready to slow down and let someone else think of everything.", 'A bath on a wooden deck looking out over the bush'],
  global: ['The lessons people remember longest are often the ones they travelled for.', 'Students on a sunny campus lawn'],
  retreat: ["Here's to a slower pace, clean air and room to think.", 'Mountains above a still river pool'],
  choose: ["You've left the choosing to us. Thank you for that trust, we don't take it lightly.", 'Mountains above a still river pool'],
};
const PARTY = {
  'Just me': 'just you', 'Two of us': 'the two of you', Family: 'your family', Friends: 'you and your friends',
  'A group': 'your group', 'A school or university': 'your students', 'A company or team': 'your team',
};
const STAY = { 'A long weekend': 'a long weekend', 'About a week': 'about a week', 'Two weeks': 'two weeks', Longer: 'a good long stay' };
const list = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);

// The guest's confirmation. Anyone can type someone else's address into the form, so it never repeats free text
// (message, organisation, phone, or a name that isn't plainly a name). That keeps the form useless for sending spam.
export function confirmation(d, email, site) {
  const known = (v, map) => [...new Set([].concat(v ?? []).filter(k => typeof k === 'string' && Object.hasOwn(map, k)))];
  const of = (v, map) => (typeof v === 'string' && Object.hasOwn(map, v) ? map[v] : '');
  const first = line(d.name, 120).split(' ')[0];
  const name = /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : '';

  // "The two of you, about a week, with Kruger and the Winelands in mind."
  const places = known(d.place, PLACES).filter(k => k !== 'suggest').map(k => PLACES[k].replace(/^The /, 'the '));
  const parts = [of(d.who, PARTY), of(d.length, STAY)].filter(Boolean);
  if (places.length) parts.push(`${parts.length ? 'with ' : ''}${places.length > 3 ? `${places.slice(0, 3).join(', ')} and more` : list(places)} in mind`);
  const trip = parts.join(', ');
  const scene = SCENES[known(d.experience, SCENES)[0]];
  const photo = known(d.experience, SCENES)[0] || 'retreat';
  // The photo travels inside the email: a link to a host other than the sender's own domain counts against us with spam filters.
  const file = `${photo === 'choose' ? 'retreat' : photo}.jpg`;

  const title = name ? `${name}, we're so glad you wrote.` : "We're so glad you wrote.";
  const paras = [
    `Your enquiry has reached us, and it's in good hands.${trip ? ` ${trip[0].toUpperCase()}${trip.slice(1)}: we can already start to picture it.` : ''}`,
    scene ? scene[0] : '',
    "One of us will read every word you wrote and write back to you personally. Until then, there's nothing you need to do.",
    "If something else comes to mind, a birthday along the way, a favourite dish, a place you've wanted to see since you were small, just reply to this email. Those are the details we love most.",
  ].filter(Boolean);
  const ps = "If you didn't send us an enquiry, someone may have typed your address by mistake. You can ignore this email.";

  const text = [title, ...paras, 'Warmly,\nAll of us at NtuVela', 'NtuVela Travel and Tours\nThe human touch in travel\nbookings@ntuvela.com', ps].join('\n\n');

  const serif = "font-family:'Playfair Display',Georgia,'Times New Roman',serif", sans = 'font-family:Montserrat,Arial,Helvetica,sans-serif';
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#F8F4EB">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F4EB"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFDF9;border:1px solid #DDD1BD">
<tr><td align="center" style="background:#203D32;padding:24px;${serif};font-size:28px;line-height:1.2;color:#F8F4EB">NtuVela</td></tr>
<tr><td style="font-size:0;line-height:0"><img src="cid:photo" width="600" alt="${esc(SCENES[photo][1])}" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td style="padding:40px 32px 20px">
<h1 style="margin:0 0 24px;${serif};font-weight:normal;font-size:30px;line-height:1.25;color:#203D32">${esc(title)}</h1>
${paras.map(t => `<p style="margin:0 0 20px;${sans};font-size:16px;line-height:1.65;color:#262626">${esc(t)}</p>`).join('\n')}
<p style="margin:32px 0 20px;${sans};font-size:16px;line-height:1.65;color:#262626">Warmly,<br><span style="${serif};font-style:italic;font-size:24px;line-height:1.5;color:#203D32">All of us at NtuVela</span></p>
</td></tr>
<tr><td style="padding:24px 32px 32px;border-top:1px solid #DDD1BD;${sans};font-size:14px;line-height:1.6;color:#57534B">NtuVela Travel and Tours<br>The human touch in travel<br><a href="mailto:${MAIL_TO}" style="color:#203D32">${MAIL_TO}</a></td></tr>
</table>
<p style="max-width:600px;margin:20px auto 0;${sans};font-size:13px;line-height:1.5;color:#57534B">${esc(ps)}</p>
</td></tr></table></body></html>`;
  return { from: GUEST_FROM, to: [email], reply_to: MAIL_TO, subject: name ? `${name}, we've got your enquiry` : "We've got your enquiry", text, html,
    attachments: [{ path: `${site}/img/email/${file}`, filename: file, content_type: 'image/jpeg', content_id: 'photo' }] };
}

// 'yes', 'no', or 'unknown' when Google can't be reached. Unknown still goes through to us: losing a guest is worse than one spam email.
async function human(secret, token, hostname) {
  if (typeof token !== 'string' || !token) return 'no';
  let v;
  try {
    const r = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`status ${r.status}`);
    v = await r.json();
  } catch (e) {
    console.error('reCAPTCHA could not be reached', String(e));
    return 'unknown';
  }
  const pass = v.success === true && v.action === 'journey' && v.hostname === hostname && v.score >= MIN_SCORE;
  if (!pass) console.warn('reCAPTCHA refused an enquiry', JSON.stringify({ success: v.success, action: v.action, hostname: v.hostname, score: v.score, errors: v['error-codes'] }));
  return pass ? 'yes' : 'no';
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

  let verified = false;
  if (env.RECAPTCHA_SECRET_KEY) {
    const check = await human(env.RECAPTCHA_SECRET_KEY, d.recaptcha, new URL(request.url).hostname);
    if (check === 'no') return reply(403, { ok: false, error: 'captcha' });
    verified = check === 'yes';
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
    const r = await send(env.RESEND_API_KEY, { from: MAIL_FROM, to: [MAIL_TO], reply_to: email, subject: `New journey enquiry from ${name}`, text, html });
    if (!r.ok) { console.error('Resend refused the enquiry', r.status, await r.text()); return reply(502, { ok: false, error: 'send' }); }
  } catch (e) {
    console.error('Resend could not be reached', String(e));
    return reply(502, { ok: false, error: 'send' });
  }

  // The enquiry is in. The guest's copy only goes out once Google has vouched for the visitor, and if it fails the enquiry still counts.
  let copy = false;
  if (verified) {
    try {
      const r = await send(env.RESEND_API_KEY, confirmation(d, email, new URL(request.url).origin));
      copy = r.ok;
      if (!r.ok) console.error('Resend refused the confirmation', r.status, await r.text());
    } catch (e) { console.error('The confirmation could not be sent', String(e)); }
  }
  return reply(200, { ok: true, copy });
}
