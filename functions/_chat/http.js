export const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});

export const sameOrigin = request => request.headers.get('Origin') === new URL(request.url).origin;

/** Reads a JSON object of at most `max` bytes, or returns null. */
export async function readJson(request, max) {
  const text = await request.text();
  if (text.length > max) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  } catch (e) { return null; }
}

/** Keeps the last `turns` well-formed messages, each cut to `chars`. */
export const cleanTurns = (list, turns, chars) => (Array.isArray(list) ? list : [])
  .filter(t => t && typeof t.text === 'string' && t.text.trim() && (t.from === 'visitor' || t.from === 'assistant'))
  .slice(-turns).map(t => ({ from: t.from, text: t.text.trim().slice(0, chars) }));

/** A light brake on repeated requests. It counts per server instance, so it slows abuse rather than stopping it. */
export function limiter(max, windowMs) {
  const seen = new Map();
  return request => {
    const now = Date.now(), key = request.headers.get('CF-Connecting-IP') || '';
    if (seen.size > 5000) seen.clear();
    const e = seen.get(key);
    if (!e || now - e.t > windowMs) { seen.set(key, { t: now, n: 1 }); return true; }
    return ++e.n <= max;
  };
}

const MIN_SCORE = 0.3; // reCAPTCHA v3: 0 is surely a bot, 1 surely a person. Shared with the Create My Journey form.

/**
 * Checks a reCAPTCHA token: 'yes', 'unsure' (a real token with a low score, common on a VPN or in a private window),
 * 'unknown' (Google can't be reached) or 'no'. Only 'no' is refused: losing a guest is worse than one spam email.
 */
export async function human(secret, token, hostname, action) {
  if (typeof token !== 'string' || !token) return 'no';
  let v;
  try {
    const r = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(8000)
    });
    if (!r.ok) throw new Error(`status ${r.status}`);
    v = await r.json();
  } catch (e) {
    console.error('reCAPTCHA unreachable:', e && e.message);
    return 'unknown';
  }
  const real = v.success === true && v.action === action && v.hostname === hostname;
  const verdict = !real ? 'no' : v.score >= MIN_SCORE ? 'yes' : 'unsure';
  if (verdict !== 'yes') console.warn('reCAPTCHA:', verdict, JSON.stringify({ action: v.action, hostname: v.hostname, score: v.score, errors: v['error-codes'] }));
  return verdict;
}
