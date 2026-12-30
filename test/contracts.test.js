import test from 'node:test';
import assert from 'node:assert/strict';
import { NyaitterClient } from '../src/NyaitterClient.js';

function makeClient() {
  const requests = [];
  const client = new NyaitterClient({
    baseUrl: 'https://example.invalid/api',
    fetch: async (url, options) => {
      requests.push({ url: new URL(url), options });
      const body = options.body ? JSON.parse(options.body) : null;
      const status = options.method === 'PUT' ? 202 : 200;
      const payload = options.method === 'PUT'
        ? { success: true, queued: true, action_id: 'test-action' }
        : { success: true, body };
      return new Response(JSON.stringify(payload), {
        status,
        headers: { 'content-type': 'application/json' },
      });
    },
  });
  return { client, requests };
}

test('group routes use server decision values and supported pagination', async () => {
  const { client, requests } = makeClient();

  await client.groups.respondJoinRequest('group-id', 'request-id', 'approve');
  await client.groups.list({ query: 'cats', limit: 7, offset: 3 });
  const signal = new AbortController().signal;
  await client.groups.getMembers('group-id', { status: 'active', limit: 5, offset: 2, query: '猫 %_' }, { signal });
  await client.groups.listMine();
  await client.groups.getMembers('group-id');

  assert.deepEqual(requests[0].options && JSON.parse(requests[0].options.body), { decision: 'approve' });
  assert.equal(requests[0].url.pathname, '/api/groups/group-id/join-requests/request-id/respond');
  assert.deepEqual(Object.fromEntries(requests[1].url.searchParams), { query: 'cats', limit: '7', offset: '3' });
  assert.deepEqual(Object.fromEntries(requests[2].url.searchParams), { status: 'active', limit: '5', offset: '2', q: '猫 %_' });
  assert.equal(requests[2].options.signal, signal);
  assert.equal(requests[3].url.searchParams.get('limit'), '50');
  assert.equal(requests[3].url.searchParams.has('post_as_user_id'), false);
  assert.deepEqual(Object.fromEntries(requests[4].url.searchParams), { status: 'active', limit: '200', offset: '0' });
});

test('post update declares and passes through the queued 202 response; quote offset is not sent', async () => {
  const { client, requests } = makeClient();
  const response = await client.posts.update(42, { content: 'edited' });
  await client.posts.getQuotes(42, { limit: 12, offset: 24 });

  assert.deepEqual(response, { success: true, queued: true, action_id: 'test-action' });
  assert.equal(requests[0].options.method, 'PUT');
  assert.deepEqual(JSON.parse(requests[0].options.body), { content: 'edited' });
  assert.deepEqual(Object.fromEntries(requests[1].url.searchParams), { limit: '12' });
});

test('thread forwards the list-page order and limit; related forwards the cursor instead of the offset', async () => {
  const { client, requests } = makeClient();

  await client.posts.getThread(42, { order: 'related', list_limit: 20 });
  await client.posts.getThread(42);
  await client.posts.getRelated(42, { cursor: 'rel1.test' });
  await client.posts.getRelated(42, { limit: 20, offset: 20 });

  assert.deepEqual(Object.fromEntries(requests[0].url.searchParams), { limit: '50', offset: '0', order: 'related', list_limit: '20' });
  assert.deepEqual(Object.fromEntries(requests[1].url.searchParams), { limit: '50', offset: '0' });
  assert.deepEqual(Object.fromEntries(requests[2].url.searchParams), { limit: '30', cursor: 'rel1.test' });
  assert.deepEqual(Object.fromEntries(requests[3].url.searchParams), { limit: '20', offset: '20' });
});

test('push handoff verification posts the signed handoff to the verify endpoint', async () => {
  const { client, requests } = makeClient();

  const response = await client.push.verifyHandoff({
    userId: 7,
    notificationId: 99,
    type: 'dm_call',
    targetId: 12,
    exp: 1799999999,
    signature: 'test-signature',
  });

  assert.equal(requests[0].options.method, 'POST');
  assert.equal(requests[0].url.pathname, '/api/push/handoff/verify');
  assert.deepEqual(JSON.parse(requests[0].options.body), {
    user_id: 7,
    notification_id: 99,
    type: 'dm_call',
    target_id: 12,
    exp: 1799999999,
    signature: 'test-signature',
  });
  assert.equal(typeof response, 'object');
});

test('DM single delete uses the registered route; removed legacy DM operations are absent', async () => {
  const { client, requests } = makeClient();

  await client.dm.deleteMessage('dm-id', 'message-id');

  assert.deepEqual(requests.map(({ options }) => options.method), ['DELETE']);
  assert.deepEqual(requests.map(({ url }) => url.pathname), ['/api/dm/dm-id/messages/message-id']);
  // 0.2.0 で旧互換メソッドは削除した（現行Serverに対応ルートがないため）。
  for (const method of ['addMember', 'removeMember']) {
    assert.equal(typeof client.dm[method], 'undefined', `client.dm.${method} must not exist`);
  }
});
