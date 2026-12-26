import test from 'node:test';
import assert from 'node:assert/strict';
import { NyaitterClient, NyaitterError } from '../src/index.js';

function mockClient(responses = []) {
  const calls = [];
  const client = new NyaitterClient({
    baseUrl: 'https://example.test/server',
    token: 'session-token',
    fetch: async (input, init = {}) => {
      const url = new URL(input);
      calls.push({ method: init.method, path: url.pathname, query: Object.fromEntries(url.searchParams), body: init.body ? JSON.parse(init.body) : undefined, headers: init.headers });
      const response = responses[calls.length - 1] ?? { status: 200, body: { success: true } };
      return new Response(JSON.stringify(response.body), {
        status: response.status,
        headers: { 'content-type': 'application/json' },
      });
    },
  });
  return { client, calls };
}

test('DM SDK maps the supported Server routes to its method, path, query and payload', async () => {
  const { client, calls } = mockClient();
  await client.dm.list();
  await client.dm.getUnreadCount();
  await client.dm.getUnreadCounts();
  await client.dm.find(7);
  await client.dm.getKeys([7, 8]);
  await client.dm.setKey('public-key-12345');
  await client.dm.getKeyMaterial();
  await client.dm.setupKey({ public_key: 'pk', wrapped_private_key: 'wk', salt: 'sa', kdf_params: { algorithm: 'PBKDF2-HMAC-SHA256', iterations: 1000000 } });
  await client.dm.getKeyChallenge();
  await client.dm.issueKeyAnswer();
  await client.dm.proveKey('ans');
  await client.dm.rotateKeyChallenge('ch');
  await client.dm.changeKey({ wrapped_private_key: 'wk2', salt: 'sa2', kdf_params: { algorithm: 'PBKDF2-HMAC-SHA256', iterations: 1000000 } });
  await client.dm.resetKey({ public_key: 'pk2', wrapped_private_key: 'wk3', salt: 'sa3', kdf_params: { algorithm: 'PBKDF2-HMAC-SHA256', iterations: 1000000 } });
  await client.dm.getConversationKeys('dm/1');
  await client.dm.getConversationKey('dm/1', 2);
  await client.dm.setConversationKeys('dm/1', { version: 2, entries: [{ user_id: 7, wrapped_key: 'wk', wrapper_public_key: 'pk', recipient_public_key: 'rk' }] });
  await client.dm.create({ members: [7, 8], title: 'room' });
  await client.dm.get('dm/1', { limit: 12, offset: 4, markRead: true });
  await client.dm.updateRoom('dm/1', { title: 'renamed', members: [7, 8], hostId: 7, post: [{ id: 3 }] });
  await client.dm.delete('dm/1');
  await client.dm.editMessage('dm/1', 'm/2', { content: 'edited' });
  await client.dm.deleteMessage('dm/1', 'm/2');
  await client.dm.sendMessage('dm/1', { content: 'hello' });
  await client.dm.accept('dm/1');
  await client.dm.decline('dm/1');
  await client.dm.markAsRead('dm/1');
  await client.dm.leave('dm/1');
  await client.dm.addReaction('dm/1', 'm/2', '👍');
  await client.dm.removeReaction('dm/1', 'm/2', '👍');

  assert.deepEqual(calls.map(({ method, path }) => [method, path]), [
    ['GET', '/server/dm'], ['GET', '/server/dm/unread'], ['GET', '/server/dm/unread-counts'],
    ['GET', '/server/dm/find'], ['GET', '/server/dm/keys'], ['POST', '/server/dm/keys'],
    ['GET', '/server/dm/keys/material'], ['POST', '/server/dm/keys/setup'], ['GET', '/server/dm/keys/challenge'],
    ['POST', '/server/dm/keys/challenge/answer'], ['POST', '/server/dm/keys/prove'],
    ['POST', '/server/dm/keys/challenge'], ['POST', '/server/dm/keys/change'],
    ['POST', '/server/dm/keys/reset'], ['GET', '/server/dm/dm%2F1/keys'],
    ['GET', '/server/dm/dm%2F1/keys/2'], ['POST', '/server/dm/dm%2F1/keys'],
    ['POST', '/server/dm'], ['GET', '/server/dm/dm%2F1'], ['PUT', '/server/dm/dm%2F1'],
    ['DELETE', '/server/dm/dm%2F1'], ['PATCH', '/server/dm/dm%2F1/messages/m%2F2'], ['DELETE', '/server/dm/dm%2F1/messages/m%2F2'],
    ['POST', '/server/dm/dm%2F1/messages'], ['POST', '/server/dm/dm%2F1/accept'],
    ['POST', '/server/dm/dm%2F1/decline'], ['POST', '/server/dm/dm%2F1/read'],
    ['POST', '/server/dm/dm%2F1/leave'],
    ['POST', '/server/dm/dm%2F1/messages/m%2F2/reactions'], ['DELETE', '/server/dm/dm%2F1/messages/m%2F2/reactions'],
  ]);
  assert.deepEqual(calls.map(({ query }) => query), [
    { limit: '50', offset: '0' }, {}, {}, { user_id: '7' }, { user_ids: '7,8' }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {},
    { limit: '12', mark_read: '1' }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {},
  ]);
  assert.deepEqual(calls.map(({ body }) => body), [
    undefined, undefined, undefined, undefined, undefined, { public_key: 'public-key-12345' },
    undefined,
    { public_key: 'pk', wrapped_private_key: 'wk', salt: 'sa', kdf_params: { algorithm: 'PBKDF2-HMAC-SHA256', iterations: 1000000 } },
    undefined, undefined, { answer: 'ans' }, { challenge: 'ch' },
    { wrapped_private_key: 'wk2', salt: 'sa2', kdf_params: { algorithm: 'PBKDF2-HMAC-SHA256', iterations: 1000000 } },
    { public_key: 'pk2', wrapped_private_key: 'wk3', salt: 'sa3', kdf_params: { algorithm: 'PBKDF2-HMAC-SHA256', iterations: 1000000 } },
    undefined, undefined,
    { version: 2, entries: [{ user_id: 7, wrapped_key: 'wk', wrapper_public_key: 'pk', recipient_public_key: 'rk' }] },
    { member: [7, 8], title: 'room' }, undefined,
    { title: 'renamed', member: [7, 8], host_id: 7, post: [{ id: 3 }] }, undefined,
    { content: 'edited' }, undefined, { message: { content: 'hello' } }, {}, {}, {}, {}, { reaction: '👍' }, { reaction: '👍' },
  ]);
  assert.ok(calls.every(({ headers }) => headers.Authorization === 'Bearer session-token'));
});

test('DM methods preserve the server error status and message', async () => {
  const { client } = mockClient([{ status: 403, body: { error: 'DM membership required' } }]);
  await assert.rejects(client.dm.get('private-room'), error =>
    error instanceof NyaitterError && error.status === 403 && error.message === 'DM membership required');
});

test('legacy DM methods without a registered Server route were removed in 0.2.0', async () => {
  const source = await import('node:fs/promises');
  const api = await source.readFile(new URL('../src/api/DmAPI.js', import.meta.url), 'utf8');
  for (const method of ['addMember', 'removeMember']) {
    assert.equal(api.indexOf(`  ${method}(`), -1, `${method} must not be defined`);
  }
});
