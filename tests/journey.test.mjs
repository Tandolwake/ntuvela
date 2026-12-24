import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/journey.js';

const site = 'https://example.test';
async function post(body) {
  const sent = [], real = globalThis.fetch;
  globalThis.fetch = async (url, o) => { sent.push(JSON.parse(o.body)); return new Response('{}'); };
  try {
    const request = new Request(site + '/api/journey', { method: 'POST', headers: { Origin: site, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const res = await onRequestPost({ request, env: { RESEND_API_KEY: 'test' } });
    return { status: res.status, sent };
  } finally { globalThis.fetch = real; }
}
const guest = { name: 'Thandi', email: 'thandi@example.com' };

test('a question is emailed as a question', async () => {
  const { status, sent } = await post({ ...guest, kind: 'question', message: 'Do you <b>plan</b> day trips?' });
  assert.equal(status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].subject, 'New question from Thandi');
  assert.match(sent[0].text, /Question: Do you/);
  assert.match(sent[0].html, /&lt;b&gt;plan/);
});
test('an empty question is refused', async () => {
  const { status, sent } = await post({ ...guest, kind: 'question', message: '  ' });
  assert.equal(status, 422);
  assert.equal(sent.length, 0);
});
test('a journey enquiry still reads as an enquiry', async () => {
  const { sent } = await post({ ...guest, experience: ['wild'] });
  assert.equal(sent[0].subject, 'New journey enquiry from Thandi');
  assert.match(sent[0].html, /New enquiry from the Create My Journey form\.<br>/);
});
test('the spam check never swallows a real guest', async () => {
  const real = globalThis.fetch; let mails = 0;
  const go = async (google, extra = {}) => {
    globalThis.fetch = async url => (String(url).includes('siteverify') ? Response.json({ success: true, action: 'journey', hostname: 'example.test', ...google }) : (mails++, new Response('{}')));
    const request = new Request(site + '/api/journey', { method: 'POST', headers: { Origin: site, 'Content-Type': 'application/json' }, body: JSON.stringify({ ...guest, experience: ['wild'], recaptcha: 't', ...extra }) });
    const res = await onRequestPost({ request, env: { RESEND_API_KEY: 'k', RECAPTCHA_SECRET_KEY: 's' } });
    return [res.status, (await res.json()).copy ?? null];
  };
  try {
    assert.deepEqual(await go({ score: .9 }, { company_website: 'filled in by the browser' }), [200, true]);
    assert.equal(mails, 2);
    assert.deepEqual(await go({ score: .1 }), [200, false]); // reaches the team, but no copy goes to an address nobody vouched for
    assert.equal(mails, 3);
    assert.equal((await go({ score: .1 }, { company_website: 'x' }))[0], 400);
    assert.equal((await go({ success: false }))[0], 403);
    assert.equal(mails, 3);
  } finally { globalThis.fetch = real; }
});
