import test from 'node:test';
import assert from 'node:assert/strict';
import { NyaitterClient } from '../src/NyaitterClient.js';

function mockClient() {
  const calls = [];
  const fetch = async (input, init = {}) => {
    const url = new URL(input);
    const body = init.body ? JSON.parse(init.body) : undefined;
    calls.push({ method: init.method, path: url.pathname, query: Object.fromEntries(url.searchParams), body });
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  return { client: new NyaitterClient({ baseUrl: 'http://127.0.0.1:0/server', fetch }), calls };
}

test('current Auth, users, reports and account-deletion helpers use Server paths and payload names', async () => {
  const { client, calls } = mockClient();
  await client.auth.initiateProvider('scratch', { username: 'cat' });
  await client.auth.verifyProvider('scratch', { username: 'cat', code: '123' });
  await client.auth.logout();
  await client.users.getPosts(7, { mode: 'replies' });
  await client.users.prepareAccountDeletion();
  await client.users.deleteAccount('confirm');
  await client.reports.create({ targetKind: 'post', targetId: 9, description: 'spam' });
  assert.deepEqual(calls.map(({ method, path, body }) => [method, path, body]), [
    ['POST', '/server/auth/scratch/initiate', { username: 'cat' }],
    ['POST', '/server/auth/scratch/verify', { username: 'cat', code: '123' }],
    ['POST', '/server/auth/logout', {}],
    ['GET', '/server/users/7/posts', undefined],
    ['POST', '/server/users/me/account/delete/prepare', {}],
    ['DELETE', '/server/users/me/account', { confirmation_token: 'confirm' }],
    ['POST', '/server/reports', { target_kind: 'post', target_id: 9, description: 'spam' }],
  ]);
});

test('recommended endpoint does not send ignored pagination; removed legacy APIs are absent', async () => {
  const { client, calls } = mockClient();
  await client.users.getRecommended({ limit: 1, offset: 99 });
  assert.deepEqual(calls.map(({ method, path, query }) => [method, path, query]), [
    ['GET', '/server/users/recommended', {}],
  ]);
  // 0.2.0 で旧互換メソッドは削除した（現行Serverに対応ルートがないため）。
  for (const method of ['login', 'register', 'checkScratch', 'linkScratch', 'linkAccount', 'setup2FA', 'verify2FA', 'disable2FA', 'startExternalAuth', 'confirmExternalAuth', 'completeExternalAuth', 'requestAccountDeletion', 'cancelAccountDeletion']) {
    assert.equal(typeof client.auth[method], 'undefined', `client.auth.${method} must not exist`);
  }
  for (const method of ['list', 'get', 'update']) {
    assert.equal(typeof client.verification[method], 'undefined', `client.verification.${method} must not exist`);
  }
  for (const method of ['getReplies', 'pinPost', 'unpinPost']) {
    assert.equal(typeof client.users[method], 'undefined', `client.users.${method} must not exist`);
  }
  for (const method of ['getByTag', 'getLiked', 'getStarred', 'getReactions', 'markAsRead']) {
    assert.equal(typeof client.posts[method], 'undefined', `client.posts.${method} must not exist`);
  }
});

test('mute helpers use Server paths', async () => {
  const { client, calls } = mockClient();
  await client.users.toggleMute(7);
  await client.users.mute(8);
  await client.users.unmute(9);
  await client.users.getMutes();
  assert.deepEqual(calls.map(({ method, path, body }) => [method, path, body]), [
    ['POST', '/server/users/7/mute', {}],
    ['POST', '/server/users/8/mute', {}],
    ['POST', '/server/users/9/mute', {}],
    ['GET', '/server/users/me/mutes', undefined],
  ]);
});

test('profile update preserves both bio aliases and their explicitly supplied falsy values', async () => {
  const { client, calls } = mockClient();

  await client.users.updateProfile({ me: 'legacy bio', bio: 'canonical bio' });
  await client.users.updateProfile({ me: '' });
  await client.users.updateProfile({ bio: null, me: false });

  assert.deepEqual(calls.map(({ method, path, body }) => [method, path, body]), [
    ['PUT', '/server/users/me', { me: 'legacy bio', bio: 'canonical bio' }],
    ['PUT', '/server/users/me', { me: '' }],
    ['PUT', '/server/users/me', { me: false, bio: null }],
  ]);
});

test('reports direct moderation, undo and translate use Server paths and payload names', async () => {
  const { client, calls } = mockClient();
  await client.reports.moderateDirectly({ postId: 9, actions: { deletePost: true } });
  await client.reports.undo(12);
  await client.translate.translate({ text: 'hello', targetLanguage: 'ja' });
  await client.translate.translate({ text: 'hello', targetLanguage: 'ja', sourceLanguage: 'en' });
  await client.translate.translateMany({ texts: ['a', 'b'], targetLanguage: 'en' });
  assert.deepEqual(calls.map(({ method, path, body }) => [method, path, body]), [
    ['POST', '/server/reports/direct', { postId: 9, actions: { deletePost: true } }],
    ['POST', '/server/reports/12/undo', {}],
    ['POST', '/server/translate', { text: 'hello', target_language: 'ja' }],
    ['POST', '/server/translate', { text: 'hello', target_language: 'ja', source_language: 'en' }],
    ['POST', '/server/translate', { texts: ['a', 'b'], target_language: 'en' }],
  ]);
});

test('request options thread signal and cache to fetch', async () => {
  const seen = [];
  const fetch = async (input, init = {}) => {
    seen.push(init);
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  const client = new NyaitterClient({ baseUrl: 'http://127.0.0.1:0/server', fetch });
  const controller = new AbortController();
  await client.notifications.list({ limit: 5, offset: 10 }, { signal: controller.signal });
  await client.auth.getMe({ cache: 'no-store' });
  assert.equal(seen[0].signal, controller.signal);
  assert.equal(seen[0].cache, 'no-store');
  assert.equal(seen[1].cache, 'no-store');
});

test('notifications list sends cursor when given and omits it otherwise', async () => {
  const { client, calls } = mockClient();
  await client.notifications.list({ limit: 50, cursor: 'CURSOR-1' });
  await client.notifications.list({ limit: 50, offset: 10 });
  assert.deepEqual(calls.map(({ method, path, query }) => [method, path, query]), [
    ['GET', '/server/notifications', { limit: '50', cursor: 'CURSOR-1', offset: '0' }],
    ['GET', '/server/notifications', { limit: '50', offset: '10' }],
  ]);
});

test('requests send Accept application/json unless overridden', async () => {
  const seen = [];
  const fetch = async (input, init = {}) => {
    seen.push(init);
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  const client = new NyaitterClient({ baseUrl: 'http://127.0.0.1:0/server', fetch });
  await client.users.get(1);
  assert.equal(seen[0].headers.Accept, 'application/json');
  await client.request('GET', '/users/1', { headers: { Accept: 'text/html' } });
  assert.equal(seen[1].headers.Accept, 'text/html');
});

test('recommended head sends viewer-present IDs and seen age as one request', async () => {
  const { client, calls } = mockClient();
  await client.posts.getRecommendedHead({ limit: 20, presentIds: [83,41], seen: [{ id: 12, ageSeconds: 900 }] });
  await client.posts.getRecommendedHead();
  assert.deepEqual(calls, [
    { method: 'POST', path: '/server/posts/recommended/head', query: {}, body: {
      limit: 20, present_ids: [83,41], seen: [{ id: 12, age_seconds: 900 }],
    } },
    { method: 'POST', path: '/server/posts/recommended/head', query: {}, body: {
      limit: 30, present_ids: [], seen: [],
    } },
  ]);
});
