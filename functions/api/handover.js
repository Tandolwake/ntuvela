// Emails a chat to bookings@ so the team can press reply. Off until RESEND_API_KEY is set in Cloudflare.
import { cleanTurns, human, json, limiter, readJson, sameOrigin } from '../_chat/http.js';

const allowed = limiter(12, 600_000);
const oneLine = (v, max) => (typeof v === 'string' ? v.replace(/[\s\p{Cc}]+/gu, ' ').trim().slice(0, max) : '');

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
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.CHAT_FROM, to: [env.CHAT_TO], reply_to: email, subject: `Website chat: ${name}`, text })
    });
    if (r.ok) return json({ sent: true });
    console.error('Resend refused the chat email:', r.status);
  } catch (e) { console.error('Resend unreachable:', e && e.message); }
  return json({ sent: false, error: 'not sent' }, 502);
}
