import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createContactHandler } from '../server/contact.js';
import contact from '../api/contact.js';

const config = { SMTP_USER: 'sender@example.org', RECEIVER_EMAIL: 'owner@example.org' };
const draft = {
  name: 'A Visitor',
  email: 'visitor@example.org',
  company: 'Example',
  type: 'web',
  details: 'Can we discuss a new website?',
};

async function request(handler, body, method = 'POST', contentType = 'application/json') {
  const response = {
    headers: {},
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(value) { this.body = value; },
  };
  await handler({ method, headers: { 'content-type': contentType }, body }, response);
  return response;
}

test('availability never sends mail or exposes settings', async () => {
  assert.equal(typeof contact, 'function');
  const handler = createContactHandler(config, { sendMail: assert.fail });
  const result = await request(handler, null, 'GET');
  assert.deepEqual(result.body, { available: true });
  assert.equal(result.headers['Cache-Control'], 'no-store');
  assert.equal((await request(handler, draft, 'PUT')).code, 405);
});

test('unconfigured delivery is explicit', async () => {
  const handler = createContactHandler({});
  assert.deepEqual((await request(handler, null, 'GET')).body, { available: false });
  assert.equal((await request(handler, draft)).code, 503);
});

test('invalid input never reaches the transport', async () => {
  const handler = createContactHandler(config, { sendMail: assert.fail });
  for (const body of [{}, null, [], '{', { ...draft, email: 'not-an-address' },
    { ...draft, type: 'unknown' }, { ...draft, name: 'Name\r\nBcc: other@example.org' }]) {
    assert.equal((await request(handler, body)).code, 400);
  }
  assert.equal((await request(handler, draft, 'POST', 'text/plain')).code, 415);
  assert.equal((await request(handler, { ...draft, extra: 'x'.repeat(32768) })).code, 413);
});

test('an accepted message uses the configured recipient and customer Reply-To', async () => {
  const messages = [];
  const handler = createContactHandler(config, {
    async sendMail(message) {
      messages.push(message);
      return { accepted: [config.RECEIVER_EMAIL] };
    },
  });
  const result = await request(handler, { ...draft, to: 'other@example.org', from: 'other@example.org' });
  assert.equal(result.code, 200);
  assert.deepEqual(result.body, { success: true });
  assert.equal(messages.length, 1);
  const [message] = messages;
  assert.equal(message.from.address, config.SMTP_USER);
  assert.equal(message.to, config.RECEIVER_EMAIL);
  assert.equal(message.replyTo.address, draft.email);
  assert.match(message.text, /Website & App Development/);
  assert.ok(message.text.includes(draft.details));
});

test('provider rejection and login failure never report success or return private details', async () => {
  for (const sendMail of [
    async () => ({ accepted: [] }),
    async () => { throw Object.assign(new Error('private details'), { code: 'EAUTH' }); },
  ]) {
    const result = await request(createContactHandler(config, { sendMail }), draft);
    assert.equal(result.code, 502);
    assert.equal(result.body.success, false);
    assert.doesNotMatch(JSON.stringify(result.body), /private details/);
  }
});
