import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { NyaitterClient } from '../src/index.js';

const serverUrl = new URL('../../Server/server/index.js', import.meta.url);
test('SDK recommended head uses the live Server route and excludes present IDs', { skip: !existsSync(serverUrl) }, async t => {
  const requireServer = createRequire(serverUrl);
  const express = requireServer('express');
  const InMemoryAdapter = requireServer('./adapters/database/InMemoryAdapter');
  const SessionManager = requireServer('./services/auth/SessionManager');
  const db = new InMemoryAdapter();
  const author = await db.createUser({ name: 'fixture author' });
  const viewer = await db.createUser({ name: 'fixture viewer' });
  const token = (await new SessionManager({ dbAdapter: db }).createSession(viewer.id, {})).token;
  const first = await db.createPost({ userId: author.id, content: 'first fixture' });
  await db.createPost({ userId: author.id, content: 'second fixture' });
  const app = express();
  app.use(express.json());
  app.locals.dbAdapter = db;
  app.use('/posts', requireServer('./routes/posts'));
  const server = await new Promise(resolve => {
    const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
  });
  t.after(() => { server.closeAllConnections(); server.close(); });
  const client = new NyaitterClient({ baseUrl: `http://127.0.0.1:${server.address().port}`, token });
  const result = await client.posts.getRecommendedHead({ limit: 10, presentIds: [first.id], seen: [{ id: first.id, ageSeconds: 10 }] });
  assert.ok(Array.isArray(result.posts));
  assert.ok(!result.posts.some(post => post.id === first.id));
  assert.ok(result.posts.length > 0, 'fixture contains available recommendations');
});
