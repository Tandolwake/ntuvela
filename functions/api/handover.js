// Emails a chat to bookings@ so the team can press reply. Off until RESEND_API_KEY is set in Cloudflare.
import { cleanTurns, human, json, limiter, readJson, sameOrigin } from '../_chat/http.js';
import { firstName, FOREST, GUEST_FROM, IVORY, letter, logo, picture, sans, send, serif, TEAM } from '../_mail.js';

const allowed = limiter(12, 600_000);
const oneLine = (v, max) => (typeof v === 'string' ? v.replace(/[\s\p{Cc}]+/gu, ' ').trim().slice(0, max) : '');

// The visitor's confirmation. Anyone can type someone else's address, so it never repeats the chat, only a plain first name.
export function confirmation(fullName, email, site) {
  const name = firstName(fullName);
  const thanks = 'Thank you for chatting with Nosiba', lead = name ? `${name}, your question is with us.` : 'Your question is with us.';
  const paras = [
    "We've received your chat with Nosiba, our website assistant. We'll read it and reply to you personally, here by email, within one working day.",
    "If there's anything you'd like to add in the meantime, simply reply to this email.",
  ];
  const ps = "If you didn't chat with us, someone may have typed your address by mistake. You can ignore this email.";
  const explore = `${site}/destinations`;
  const row = (id, height, alt) => `<img src="cid:${id}" width="640" height="${height}" alt="${alt}" style="display:block;width:100%;height:auto;border:0;${serif};font-size:28px;color:${FOREST}">`;
  return {
    from: GUEST_FROM, to: [email], reply_to: TEAM,
    subject: name ? `${name}, we've received your chat with Nosiba` : "We've received your chat with Nosiba",
    text: [thanks, lead, ...paras, 'Warmly,\nAll of us at NtuVela', `While you wait, see where South Africa could take you:\n${explore}`,
      `NtuVela Travel and Tours\nThe human touch in travel\n${TEAM}`, ps].join('\n\n'),
    html: letter({
      title: thanks, paras, ps,
      top: `<tr><td bgcolor="${FOREST}" style="background:${IVORY};font-size:0;line-height:0">${row('nosiba', 440, `NtuVela. ${thanks}`)}</td></tr>`,
      scene: `<h1 class="lead" style="margin:0 0 24px;${serif};font-weight:normal;font-size:34px;line-height:1.2;color:${FOREST}">${lead.replace('with us', 'with&nbsp;us')}</h1>`,
      after: `<tr><td style="font-size:0;line-height:0"><a href="${explore}">${row('canyon', 360, 'Blyde River Canyon, Mpumalanga')}</a></td></tr>
<tr><td class="pad" bgcolor="${IVORY}" style="background:${IVORY};padding:40px 40px 48px">
<p class="lead" style="margin:0 0 24px;${serif};font-size:30px;line-height:1.25;color:${FOREST}">While you wait, see where South Africa could take you.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="${FOREST}" style="background:${FOREST};padding:17px 28px"><a href="${explore}" style="${sans};font-size:13px;line-height:1.2;letter-spacing:2px;color:${IVORY};text-decoration:none">EXPLORE DESTINATIONS</a></td></tr></table>
</td></tr>`,
    }),
    attachments: [picture(site, 'chat-nosiba.jpg', 'nosiba'), picture(site, 'chat-canyon.jpg', 'canyon'), logo(site)],
  };
}

// Only for a visitor Google has vouched for. The chat has already reached the team, so a failure here changes nothing for them.
async function confirm(key, name, email, site) {
  try {
    const r = await send(key, confirmation(name, email, site));
    if (!r.ok) console.error('Resend refused the chat confirmation:', r.status);
    return r.ok;
  } catch (e) { console.error('The chat confirmation could not be sent:', e && e.message); return false; }
}

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  if (!env.RESEND_API_KEY) return json({ sent: false, error: 'not set up' }, 503);
  const body = await readJson(request, 40_000);
  if (!body) return json({ sent: false, error: 'bad request' }, 400);
  const name = oneLine(body.name, 80), email = oneLine(body.email, 254);
  const turns = cleanTurns(body.transcript, 60, 1000);
  if (!name || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) || !turns.some(t => t.from === 'visitor')) {
    return json({ sent: false, error: 'bad request' }, 400);
  }
  if (!allowed(request)) return json({ sent: false, error: 'slow down' }, 429);
  const check = env.RECAPTCHA_SECRET_KEY ? await human(env.RECAPTCHA_SECRET_KEY, body.recaptcha, new URL(request.url).hostname, 'chat') : 'unknown';
  if (check === 'no') return json({ sent: false, error: 'captcha' }, 403);
  // "website" is a hidden trap field. Browsers can fill it in for a real guest, so it only counts when Google hasn't vouched for them.
  if (body.website && check !== 'yes') return json({ sent: false, error: 'bad request' }, 400);

  const text = `${name} (${email}) asked something the website chat couldn't answer.\nPress reply to write back to them.\n${check === 'unsure' ? 'Google was not sure this is a real person, so take care with links.\n' : ''}\n` +
    turns.map(t => `${t.from === 'visitor' ? name : 'Website assistant'}:\n${t.text}`).join('\n\n') + '\n';
  try {
    const r = await send(env.RESEND_API_KEY, { from: env.CHAT_FROM, to: [env.CHAT_TO], reply_to: email, subject: `Website chat: ${name}`, text });
    if (r.ok) return json({ sent: true, copy: check === 'yes' && await confirm(env.RESEND_API_KEY, name, email, new URL(request.url).origin) });
    console.error('Resend refused the chat email:', r.status);
  } catch (e) { console.error('Resend unreachable:', e && e.message); }
  return json({ sent: false, error: 'not sent' }, 502);
}
