import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';

async function freePort() {
  const s = createServer();
  s.listen(0, '127.0.0.1');
  await once(s, 'listening');
  const { port } = s.address();
  await new Promise((resolve, reject) => s.close((err) => (err ? reject(err) : resolve())));
  return port;
}

async function waitForHealth(base, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`${base}/health`);
      if (res.ok) return;
    } catch { /* retry until the server binds */ }
    await delay(50);
  }
  throw new Error(`server did not become healthy at ${base}/health`);
}

test('production server binds, serves health, app shell, and guide fallback', async (t) => {
  const port = await freePort();
  const child = spawn(process.execPath, ['server/index.mjs'], {
    env: { ...process.env, PORT: String(port), HOST: '0.0.0.0' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(() => {
    if (!child.killed) child.kill('SIGTERM');
  });

  let stderr = '';
  child.stderr.on('data', (chunk) => { stderr += chunk; });
  child.on('exit', (code, signal) => {
    if (code && code !== 0) stderr += `\nexit ${code} ${signal || ''}`;
  });

  const base = `http://127.0.0.1:${port}`;
  await waitForHealth(base);

  const health = await fetch(`${base}/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true });

  const healthz = await fetch(`${base}/healthz`);
  assert.equal(healthz.status, 200);

  const home = await fetch(`${base}/`);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /PinkLine Saathi/);

  const guide = await fetch(`${base}/api/guide`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: 'Where do I change?', lang: 'en' }),
  });
  assert.equal(guide.status, 200);
  const body = await guide.json();
  assert.equal(body.fallback, true);
  assert.equal(typeof body.spokenReply, 'string');
  assert.ok(body.spokenReply.length > 0);

  if (stderr) assert.equal(stderr.includes('server failed to start'), false);
});
