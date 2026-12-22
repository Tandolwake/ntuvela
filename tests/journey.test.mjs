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
