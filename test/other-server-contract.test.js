import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';

const serverAvailable = existsSync(new URL('../../Server/server/index.js', import.meta.url));
if (!serverAvailable) {
  test('other SDK contract inventory matches currently registered Server routes', (t) => {
    t.skip('Server repository (../Server) not found next to nyaitter.js');
  });
} else {

// Server route modules only register Express routes here; no app, DB adapter,
// listener, or persistent store is created. This checks Server's own registry,
// not the separate SDK fetch-mock wire-contract tests.
const requireServer = createRequire(new URL('../../Server/server/index.js', import.meta.url));
const api = requireServer('./utils/ApiRegistry');
const routes = [
  'spaces', 'notifications', 'calls', 'polls', 'push', 'imposters', 'ranking',
  'rules', 'ui', 'oembed', 'urlCards', 'status', 'lists', 'bookmarkFolders', 'analytics',
];

const expected = [
  'GET /spaces/:spaceId', 'PATCH /spaces/:spaceId', 'POST /spaces/:spaceId/leave',
  'POST /notifications', 'GET /notifications', 'GET /notifications/unread',
  'PUT /notifications/:id/read', 'PUT /notifications/:id/clicked', 'DELETE /notifications/:id',
  'PUT /notifications/read-group', 'PUT /notifications/read-all', 'PUT /notifications/click-all', 'PUT /notifications/read-by-post',
  'GET /calls/stages', 'POST /calls/stages', 'GET /calls/stages/:id', 'GET /calls/stages/live',
  'POST /calls/stages/:id/guest-session', 'DELETE /calls/stages/guest-session',
  'PATCH /calls/stages/:id', 'GET /calls/dm/:id',
  'GET /polls/:pollId', 'POST /polls/:pollId/vote',
  'GET /push/config', 'POST /push/handoff/verify', 'POST /push/subscriptions', 'DELETE /push/subscriptions',
  'GET /imposters', 'POST /imposters', 'POST /imposters/:imposterId/members',
  'PATCH /imposters/:imposterId/members/:memberId', 'DELETE /imposters/:imposterId/members/:memberId',
  'DELETE /imposters/:imposterId', 'GET /ranking/me', 'GET /ranking/daily/:scope/:metric', 'GET /ranking/:type', 'GET /rules',
  'GET /lists', 'GET /lists/subscriptions', 'POST /lists', 'GET /lists/:listId', 'PATCH /lists/:listId', 'DELETE /lists/:listId',
  'GET /lists/:listId/members', 'GET /lists/:listId/members/match', 'PUT /lists/:listId/members/:userId', 'DELETE /lists/:listId/members/:userId',
  'GET /lists/:listId/timeline', 'PUT /lists/:listId/subscription', 'DELETE /lists/:listId/subscription',
  'GET /bookmark-folders', 'POST /bookmark-folders', 'PATCH /bookmark-folders/:folderId', 'DELETE /bookmark-folders/:folderId',
  'PUT /bookmark-folders/posts/:postId', 'GET /bookmark-folders/:folderId/posts',
  'GET /analytics/overview', 'GET /analytics/posts',
  'GET /ui/summary', 'GET /oembed', 'GET /url-cards', 'GET /status',
];

test('other SDK contract inventory matches currently registered Server routes', () => {
  // This test file runs in its own node:test process: import each real route
  // module once, then compare only the specified families. Requiring modules
  // registers paths but does not invoke handlers or start the Server.
  for (const route of routes) requireServer(`./routes/${route}`);
  const actual = api.getEndpoints()
    .filter(({ tag }) => ['spaces', 'notifications', 'calls', 'polls', 'push', 'imposters', 'ranking', 'rules', 'ui', 'oembed', 'url-cards', 'system', 'lists', 'bookmark-folders', 'analytics'].includes(tag))
    .map(({ method, fullPath }) => `${method.toUpperCase()} ${fullPath}`)
    .sort();
  assert.deepEqual(actual, [...expected].sort());
});
}
