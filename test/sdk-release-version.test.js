import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { NyaitterClient, SDK_VERSION } from '../src/index.js';
import * as esm from '../dist/index.js';

const require = createRequire(import.meta.url);
const browser = {};
vm.runInNewContext(readFileSync(new URL('../dist/nyaitter.js', import.meta.url), 'utf8'), browser);

test('release version agrees with the package, lock, source and all JS distributions', async () => {
  const pkg = require('../package.json');
  const lock = require('../package-lock.json');
  const cjs = require('../dist/index.cjs');
  for (const version of [lock.version, lock.packages[''].version, SDK_VERSION, esm.SDK_VERSION,
    cjs.SDK_VERSION, browser.Nyaitter.SDK_VERSION]) assert.equal(version, pkg.version);
  for (const sdk of [esm, cjs, browser.Nyaitter]) {
    assert.equal(typeof sdk.NyaitterClient.prototype.request, 'function');
    assert.equal(typeof sdk.ListsAPI.prototype.matchMembers, 'function');
  }
  const client = new NyaitterClient({ baseUrl: 'https://example.test/api', fetch: async (url, init) => {
    assert.equal(init.headers['X-Nyaitter-JS-Version'], pkg.version);
    return Response.json({ server: 'ok' });
  } });
  await client.system.getStatus();
});
