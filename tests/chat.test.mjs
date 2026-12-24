// Run: node --test tests/*.test.mjs   (Node 22+). Uses a stand-in for the model and for Resend; nothing is sent.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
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
// `choice` is one id, or { id: probability } for several. `fits` is one score, or a list in order of probability.
const model = (choice, p, fits, seen = [], risky = 0, missing = 0) => ({ AI: { run: async (id, req) => { seen.push([id, req]);
  const probabilities = typeof choice === 'string' ? { [choice]: p } : choice;
  const top = Object.keys(probabilities).sort((a, b) => probabilities[b] - probabilities[a])[0];
  return { answers: req.questions.topic ? { topic: { choice: top, probabilities }, risky: { noul: risky } }
    : Object.fromEntries(Object.keys(req.questions).map(k => [k, { noul: k.startsWith('missing') ? missing : [fits].flat()[k.slice(4)] ?? 0 }])) }; } } });
const ask = async (q, env) => (await post(chat, { message: q }, env)).json();

test('answers file is sound', () => {
  const ids = DATA.answers.map(a => a.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes('none') && !ids.includes('person'));
  DATA.suggestions.forEach(s => assert.ok(ids.includes(s), s));
  DATA.answers.forEach(a => {
    assert.ok(a.question && a.matches && a.answer, a.id);
    assert.ok(!/\[|confirm/i.test(a.answer), `${a.id} holds a placeholder or an unconfirmed promise`);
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
  for (const env of [model('safari', .05, .9), model('safari', .9, .2), model('none', .9, .9), model('made-up', .9, .9),
    model('safari', .9, .9, [], .9), model('price', .9, .9, [], .9), model('safari', .9, .9, [], 0, .9)]) {
    const r = await ask('is that lodge safe for us?', env);
    assert.deepEqual([r.kind, r.reason], ['handover', 'unknown']);
  }
});
test('close matches are all checked and the best fit is used', async () => {
  const split = { 'best-time-sa': .4, 'best-time-cape-town': .35, weather: .15 };
  assert.equal((await ask('when should I come to the Cape?', model(split, 0, [.3, .95, .5]))).id, 'best-time-cape-town');
  assert.equal((await ask('when should I come to the Cape?', model(split, 0, [.3, .4, .5]))).kind, 'handover');
});
test('safety, health and visa questions only get answers written for them', async () => {
  assert.equal((await ask('is it dangerous there?', model('safety', .9, .9, [], .95))).id, 'safety');
  const r = await ask('is Hole in the Wall safe?', model({ 'eastern-cape': .6, swimming: .3 }, 0, [.9, .9], [], .95));
  assert.equal(r.id, 'swimming');
});
test('general travel facts carry a source, and visitors never see it', async () => {
  for (const a of DATA.answers.filter(a => a.risk && !a.partial)) assert.ok(a.source, a.id);
  assert.ok(!('source' in await ask('When is the best time to visit Cape Town?', {})));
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
    assert.deepEqual(await r.json(), { sent: true, copy: false });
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
    for (const bad of [{ ...ok, success: false }, { ...ok, action: 'journey' }, { ...ok, hostname: 'evil.example' }]) assert.equal(await go(bad), 403);
    assert.equal(await go(ok, ''), 403);
    assert.equal(sent, 2); // the chat to the team, and the visitor's confirmation
    // A low score still reaches the team. A browser that fills in the hidden field only matters when Google isn't sure.
    assert.equal(await go({ ...ok, score: .1 }), 200);
    good.website = 'filled';
    assert.equal(await go(ok), 200);
    assert.equal(await go({ ...ok, score: .1 }), 400);
    delete good.website;
    assert.equal(sent, 5); // no confirmation for the low score
    assert.equal(await go(() => { throw new Error('down'); }), 200);
  } finally { globalThis.fetch = real; }
});
test('the confirmation repeats nothing but a plain first name', () => {
  const mail = hand.confirmation('Dana <b>Buy now</b>', 'dana@example.com', 'https://ntuvela.com');
  assert.equal(mail.subject, "Dana, we've received your chat with Nosiba");
  assert.doesNotMatch(mail.html + mail.text, /Buy now/);
  // every picture it shows is sent along and exists on the site
  assert.deepEqual([...new Set([...mail.html.matchAll(/cid:(\w+)/g)].map(m => m[1]))].sort(), mail.attachments.map(a => a.content_id).sort());
  for (const a of mail.attachments) assert.ok(existsSync(new URL('../public' + new URL(a.path).pathname, import.meta.url)), a.path);
  assert.equal(hand.confirmation('http://x.co win', 'a@b.co').subject, "We've received your chat with Nosiba");
});
