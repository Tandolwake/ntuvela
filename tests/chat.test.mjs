// Run: node --test tests/*.test.mjs   (Node 22+). Uses a stand-in for the model and for Resend; nothing is sent.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { registerHooks } from 'node:module';

registerHooks({ // Cloudflare imports .json directly; Node needs to be told
  resolve(s, c, next) { const r = next(s, c); return s.endsWith('.json') ? { ...r, importAttributes: { type: 'json' } } : r; }
});
const chat = await import('../functions/api/chat.js');
const hand = await import('../functions/api/handover.js');
const DATA = JSON.parse(readFileSync(new URL('../functions/_chat/answers.json', import.meta.url)));
const ORIGIN = 'https://ntuvela.com';
// Each page is one file in src/pages; the six Collection pages come from src/data/collection.ts.
const source = f => new URL('../src/' + f, import.meta.url);
const LINES = readFileSync(source('data/collection.ts'), 'utf8');
const pageExists = href => { const slug = href.replace('.html', '');
  return existsSync(source(`pages/${slug}.astro`)) || (slug.startsWith('collection-') && LINES.includes(`"${slug.slice(11)}"`)); };
let ip = 0;
const post = (fn, body, env = {}, origin = ORIGIN) => fn.onRequestPost({ env, request: new Request(ORIGIN + '/api/x', {
  method: 'POST', headers: { Origin: origin, 'CF-Connecting-IP': String(ip++) }, body: typeof body === 'string' ? body : JSON.stringify(body) }) });
const model = (choice, p, fits, seen = [], risky = 0, missing = 0) => ({ AI: { run: async (id, req) => { seen.push([id, req]);
  return { answers: req.questions.topic ? { topic: { choice, probabilities: { [choice]: p } }, risky: { noul: risky } } : { fits: { noul: fits }, missing: { noul: missing } } }; } } });
const ask = async (q, env) => (await post(chat, { message: q }, env)).json();

test('answers file is sound', () => {
  const ids = DATA.answers.map(a => a.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes('none') && !ids.includes('person'));
  DATA.suggestions.forEach(s => assert.ok(ids.includes(s), s));
  DATA.answers.forEach(a => {
    assert.ok(a.question && a.matches && a.answer, a.id);
    assert.ok(!/\[|confirm|working day/i.test(a.answer), `${a.id} holds a placeholder or an unconfirmed promise`);
    // "Is it safe to swim there?" must never be met with "Yes. We go there."
    assert.ok(!/^(yes|no)\b/i.test(a.answer), `${a.id} starts with yes or no`);
    if (a.link) assert.ok(pageExists(a.link.href), a.link.href);
  });
});
test('a sure match returns the approved words exactly', async () => {
  const r = await ask('got any lions?', model('safari', .9, .9));
  assert.equal(r.text, DATA.answers.find(a => a.id === 'safari').answer);
});
test('unsure, unfitting, unknown and invented choices go to the team', async () => {
  for (const env of [model('safari', .3, .9), model('safari', .9, .2), model('none', .9, .9), model('made-up', .9, .9),
    model('safari', .9, .9, [], .9), model('price', .9, .9, [], .9), model('safari', .9, .9, [], 0, .9)]) {
    const r = await ask('is a safari safe?', env);
    assert.deepEqual([r.kind, r.reason], ['handover', 'unknown']);
  }
});
test('model failure (free allowance used up) goes to the team', async () => {
  const r = await ask('anything', { AI: { run: async () => { throw new Error('3036'); } } });
  assert.deepEqual([r.kind, r.reason], ['handover', 'busy']);
  assert.equal((await ask('anything', {})).reason, 'busy');
});
test('an emergency always gets the emergency answer', async () => {
  assert.equal((await ask('someone is hurt', model('emergency', .9, 0, [], .99))).id, 'emergency');
});
test('suggested questions never use the model', async () => {
  const seen = [];
  for (const id of DATA.suggestions) assert.equal((await ask(DATA.answers.find(a => a.id === id).question, model('none', 1, 0, seen))).id, id);
  assert.equal(seen.length, 0);
});
test('bad requests are refused', async () => {
  assert.equal((await post(chat, { message: 'x' }, {}, 'https://evil.example')).status, 403);
  for (const b of ['{', '[]', {}, { message: ' ' }, { message: 'x'.repeat(401) }, { message: 5 }]) assert.equal((await post(chat, b)).status, 400);
});
const good = { name: 'Dana\r\nBcc: x', email: 'dana@example.com', transcript: [{ from: 'visitor', text: 'Is it safe?' }] };
test('hand-over: never says sent unless Resend accepted it', async () => {
  const real = globalThis.fetch, calls = [];
  const env = { RESEND_API_KEY: 'k', CHAT_TO: 'bookings@ntuvela.com', CHAT_FROM: 'NtuVela website <website@ntuvela.com>' };
  try {
    globalThis.fetch = async (u, o) => { calls.push(JSON.parse(o.body)); return new Response('{}', { status: 200 }); };
    let r = await post(hand, good, {});
    assert.equal(r.status, 503); assert.equal((await r.json()).sent, false); assert.equal(calls.length, 0);
    r = await post(hand, good, env);
    assert.deepEqual(await r.json(), { sent: true });
    assert.deepEqual(calls[0].to, ['bookings@ntuvela.com']);
    assert.equal(calls[0].reply_to, 'dana@example.com');
    assert.equal(calls[0].subject, 'Website chat: Dana Bcc: x');
    assert.match(calls[0].text, /Is it safe\?/);
    for (const b of [{ ...good, email: 'nope' }, { ...good, name: '' }, { ...good, website: 'spam' }, { ...good, transcript: [] }]) assert.equal((await post(hand, b, env)).status, 400);
    assert.equal(calls.length, 1);
    globalThis.fetch = async () => new Response('{}', { status: 403 });
    assert.equal((await (await post(hand, good, env)).json()).sent, false);
    globalThis.fetch = async () => { throw new Error('down'); };
    assert.equal((await (await post(hand, good, env)).json()).sent, false);
  } finally { globalThis.fetch = real; }
});
test('hand-over: reCAPTCHA is checked for this form and this site', async () => {
  const real = globalThis.fetch; let google, sent = 0;
  const env = { RESEND_API_KEY: 'k', RECAPTCHA_SECRET_KEY: 's', CHAT_TO: 'a@b.co', CHAT_FROM: 'x' };
  const ok = { success: true, action: 'chat', hostname: 'ntuvela.com', score: .9 };
  try {
    globalThis.fetch = async u => { if (String(u).includes('siteverify')) return google(); sent++; return new Response('{}'); };
    const go = async (v, recaptcha = 't') => { google = typeof v === 'function' ? v : () => Response.json(v); return (await post(hand, { ...good, recaptcha }, env)).status; };
    assert.equal(await go(ok, undefined), 200);
    for (const bad of [{ ...ok, success: false }, { ...ok, action: 'journey' }, { ...ok, hostname: 'evil.example' }, { ...ok, score: .1 }]) assert.equal(await go(bad), 403);
    assert.equal(await go(ok, ''), 403);
    assert.equal(sent, 1);
    assert.equal(await go(() => { throw new Error('down'); }), 200);
  } finally { globalThis.fetch = real; }
});
