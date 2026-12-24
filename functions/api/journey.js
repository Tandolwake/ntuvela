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
  'garden-route': 'The Garden Route and Tsitsikamma', addo: 'Addo Elephant Park', 'wild-coast': 'The Wild Coast',
  durban: 'Durban and the KwaZulu-Natal coast', isimangaliso: 'iSimangaliso and St Lucia',
  hluhluwe: 'Hluhluwe-iMfolozi', drakensberg: 'The Drakensberg', kruger: 'Kruger',
  panorama: 'The Panorama Route', johannesburg: 'Johannesburg and Soweto',
  pilanesberg: 'Pilanesberg, Madikwe and Sun City', namaqualand: 'Namaqualand in flower',
  'zulu-kingdom': 'The Zulu Kingdom', cederberg: 'The Cederberg and San rock art',
  'robben-island': 'Robben Island', 'golden-gate': 'Golden Gate and Clarens',
  mapungubwe: 'Mapungubwe and Limpopo', kalahari: 'The Kalahari', pretoria: 'Pretoria',
  'cape-wildlife': 'Wildlife near Cape Town', 'mandela-country': "Mandela's Eastern Cape", 'port-alfred': 'Port Alfred', suggest: 'Suggest for me',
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

// Per Collection choice: a line of welcome, and what its prints show. The first two choices pick the picture at the top
// (img/email/wild-taste.jpg and so on).
const SCENES = {
  wild: ["There's a moment in the bush, just before sunrise, when everything goes quiet. We hope you get to hear it.", 'a safari vehicle at sunset'],
  roots: ['The stories that stay with you here are the ones told by the people who live them.', 'the painted houses of Bo-Kaap'],
  taste: ['Come hungry. The best conversations in this country tend to happen around a table.', 'vineyards and a shared table'],
  luxe: ["We hope you're ready to slow down and let someone else think of everything.", 'the Cape coast from above'],
  global: ['The lessons people remember longest are often the ones they travelled for.', 'students out exploring together'],
  retreat: ["Here's to a slower pace, clean air and room to think.", 'a turquoise lagoon'],
  choose: ["You've left the choosing to us. Thank you for that trust, we don't take it lightly.", ''],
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

  // Their trip, a line at a time: "The two of you" / "About a week" / "Kruger and the Winelands"
  const places = known(d.place, PLACES).filter(k => k !== 'suggest').map(k => PLACES[k].replace(/^The /, 'the '));
  const trip = [of(d.who, PARTY), of(d.length, STAY), places.length > 3 ? `${places.slice(0, 3).join(', ')} and more` : list(places)]
    .filter(Boolean).map(t => (t.startsWith('iS') ? t : t[0].toUpperCase() + t.slice(1))); // iSimangaliso keeps its own capitals
  const loves = known(d.experience, SCENES);
  const scene = loves.length ? SCENES[loves[0]][0] : '';
  const prints = Object.keys(SCENES).filter(k => k !== 'choose' && loves.slice(0, 2).includes(k));
  const file = `${prints.join('-') || 'mix'}.jpg`;
  const alt = `Photo prints taped together: ${prints.map(k => SCENES[k][1]).join(', ') || 'the Cape coast, a shared table and zebras at a waterhole'}`;

  const hello = name ? `${name},` : 'Hello,', glad = "we're so glad you wrote.";
  const got = "Your enquiry has reached us, and it's in good hands. We'll read every word you wrote and write back to you personally.";
  const more = "If something else comes to mind, a birthday along the way, a favourite dish, a place you've wanted to see since you were small, just reply to this email. Those are the details we love most.";
  const picture = 'We can already start to picture it.';
  const ps = "If you didn't send us an enquiry, someone may have typed your address by mistake. You can ignore this email.";

  const text = [`${hello} ${glad}`, trip.length ? `${trip.join('\n')}\n${picture}` : '', scene, got, more, 'Warmly,\nAll of us at NtuVela',
    `NtuVela Travel and Tours\nThe human touch in travel\n${MAIL_TO}`, ps].filter(Boolean).join('\n\n');

  // Forest and gold here are the exact colours of the picture's edges, so the prints sit across the two bands.
  const FOREST = '#1F3D31', GOLD = '#C2A667', SAND = '#DCC9AC', IVORY = '#F8F4EB';
  const serif = "font-family:'Playfair Display',Georgia,'Times New Roman',serif", sans = 'font-family:Montserrat,Arial,Helvetica,sans-serif';
  const para = t => `<p style="margin:0 0 20px;${sans};font-size:17px;line-height:1.65;color:#262626">${esc(t)}</p>`;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(`${hello} ${glad}`)}</title>
<style>@media (max-width:480px){.pad{padding-left:24px!important;padding-right:24px!important}.h1{font-size:42px!important}.trip{font-size:30px!important}.scene{font-size:25px!important}}</style>
<!--[if mso]><style>h1,.trip,.scene,.brand{font-family:Georgia,serif!important}p,a{font-family:Arial,sans-serif!important}</style><![endif]--></head>
<body style="margin:0;padding:0;background:${IVORY}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${IVORY}" style="background:${IVORY}"><tr><td align="center">
<!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px">
<tr><td class="pad" bgcolor="${FOREST}" style="background:${FOREST};padding:32px 40px 24px">
<p class="brand" style="margin:0 0 40px;${serif};font-size:24px;line-height:1.2;color:${IVORY}">NtuVela</p>
<h1 class="h1" style="margin:0;${serif};font-weight:normal;font-size:60px;line-height:1.08;color:${IVORY}">${esc(hello)}<br><em style="color:${SAND}">${esc(glad).replace('you wrote', 'you&nbsp;wrote')}</em></h1>
</td></tr>
<tr><td bgcolor="${FOREST}" style="background:${FOREST};font-size:0;line-height:0"><img src="cid:photo" width="640" alt="${esc(alt)}" style="display:block;width:100%;height:auto;border:0"></td></tr>
${trip.length ? `<tr><td class="pad" bgcolor="${GOLD}" style="background:${GOLD};padding:16px 40px 44px">
${trip.map(t => `<p class="trip" style="margin:0;padding:12px 0;border-bottom:1px solid ${FOREST};${serif};font-size:36px;line-height:1.2;color:${FOREST}">${esc(t)}</p>`).join('\n')}
<p style="margin:20px 0 0;${sans};font-size:17px;line-height:1.5;color:${FOREST}">${picture}</p>
</td></tr>` : `<tr><td height="24" bgcolor="${GOLD}" style="background:${GOLD};height:24px;font-size:0;line-height:0">&nbsp;</td></tr>`}
<tr><td class="pad" bgcolor="#FFFDF9" style="background:#FFFDF9;padding:48px 40px 32px">
${scene ? `<p class="scene" style="margin:0 0 32px;${serif};font-style:italic;font-size:30px;line-height:1.35;color:${FOREST}">${esc(scene)}</p>` : ''}
${para(got)}
${para(more)}
</td></tr>
<tr><td class="pad" bgcolor="${FOREST}" style="background:${FOREST};padding:40px">
<p style="margin:0;${sans};font-size:17px;line-height:1.6;color:${IVORY}">Warmly,</p>
<p class="scene" style="margin:4px 0 28px;${serif};font-style:italic;font-size:34px;line-height:1.3;color:${SAND}">All of us at NtuVela</p>
<p style="margin:0;${sans};font-size:14px;line-height:1.7;color:${IVORY}">NtuVela Travel and Tours<br>The human touch in travel<br><a href="mailto:${MAIL_TO}" style="color:${IVORY}">${MAIL_TO}</a></p>
</td></tr>
<tr><td class="pad" style="padding:20px 40px 32px"><p style="margin:0;${sans};font-size:13px;line-height:1.5;color:#57534B">${esc(ps)}</p></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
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

  // The short question form on the same page sends kind: 'question' (assets/ask.js).
  const question = d.kind === 'question';
  if (question && !block(d.message, 5000)) return reply(422, { ok: false, error: 'fields' });
  const intro = question ? 'New question from the website.' : 'New enquiry from the Create My Journey form.';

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
    [question ? 'Question' : 'Message', block(d.message, 5000)],
  ].filter(([, v]) => v);

  const text = intro + '\nReply to this email to answer the guest directly.\n\n'
    + rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222">'
    + `<p>${intro}<br>Reply to this email to answer the guest directly.</p>`
    + '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">'
    + rows.map(([k, v]) => `<tr><th align="left" valign="top" style="padding:8px 24px 8px 0;border-top:1px solid #ddd">${esc(k)}</th>`
      + `<td valign="top" style="padding:8px 0;border-top:1px solid #ddd">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')
    + '</table></div>';

  try {
    const r = await send(env.RESEND_API_KEY, { from: MAIL_FROM, to: [MAIL_TO], reply_to: email, subject: `${question ? 'New question' : 'New journey enquiry'} from ${name}`, text, html });
    if (!r.ok) { console.error('Resend refused the enquiry', r.status, await r.text()); return reply(502, { ok: false, error: 'send' }); }
  } catch (e) {
    console.error('Resend could not be reached', String(e));
    return reply(502, { ok: false, error: 'send' });
  }

  // The enquiry is in. A question gets no copy, since the copy is written for a trip. The guest's copy only goes out once Google has vouched for the visitor, and if it fails the enquiry still counts.
  let copy = false;
  if (verified && !question) {
    try {
      const r = await send(env.RESEND_API_KEY, confirmation(d, email, new URL(request.url).origin));
      copy = r.ok;
      if (!r.ok) console.error('Resend refused the confirmation', r.status, await r.text());
    } catch (e) { console.error('The confirmation could not be sent', String(e)); }
  }
  return reply(200, { ok: true, copy });
}
