import assert from 'node:assert/strict';
import test from 'node:test';
import { ListsAPI } from '../src/api/ListsAPI.js';

test('member match is scoped, bounded and never represented by an unfiltered page', async () => {
  const calls = [];
  const api = new ListsAPI({ _get: async (...args) => { calls.push(args); return { member_ids: [99] }; } });
  assert.deepEqual(await api.matchMembers('test/list', []), { member_ids: [] });
  for (const invalid of [[0], [-1], [2147483648], [3.14], ['99'], Array(101).fill(99)]) await assert.rejects(api.matchMembers('test/list', invalid));
  assert.deepEqual(calls, []);
  const signal = new AbortController().signal;
  assert.deepEqual(await api.matchMembers('test/list', [99, 5, 99], { signal }), { member_ids: [99] });
  assert.deepEqual(calls, [['/lists/test%2Flist/members/match', { ids: [99, 5] }, { signal, cache: 'no-store' }]]);
  for (const response of [{}, { member_ids: [100] }, { member_ids: ['99'] }]) {
    const invalid = new ListsAPI({ _get: async () => response });
    await assert.rejects(invalid.matchMembers('test', [99]), /Invalid membership response/);
  }
});

import { NyaitterClient } from '../src/index.js';
test('batch queries share wire encoding for user, post and membership reads', async () => {
  const urls = [];
  const client = new NyaitterClient({ baseUrl: 'https://example.test/api', fetch: async (input) => {
    urls.push(new URL(input)); return Response.json({ member_ids: [] });
  } });
  for (const ids of [[5, 99], '5,99']) {
    await client.users.getBatch(ids); await client.posts.getPage({ ids });
  }
  await client.lists.matchMembers('test', [5, 99]);
  assert.deepEqual(urls.map(url => url.searchParams.get('ids')), Array(5).fill('5,99'));
});
