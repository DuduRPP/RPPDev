import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchVisitorCount, parseVisitorCount } from '../src/lib/visitor-counter.ts';

test('parses valid finite non-negative integer payloads', () => {
  assert.equal(parseVisitorCount({ count: 1248 }), 1248);
  assert.equal(parseVisitorCount({ visits: 42 }), 42);
  assert.equal(parseVisitorCount({ count: 0 }), 0);
  assert.equal(parseVisitorCount({ count: 999_999_999 }), 999_999_999);
});

test('rejects invalid, negative, fractional, or oversized payloads', () => {
  for (const invalid of [
    { count: -1 },
    { visits: -5 },
    { count: 1.5 },
    { count: Number.NaN },
    { count: Number.POSITIVE_INFINITY },
    { count: 1_000_000_000 },
    { count: '1248' },
    {},
    null,
    undefined,
    42,
    '1248',
  ]) {
    assert.equal(parseVisitorCount(invalid), null);
  }
});

test('returns parsed integer on valid HTTP 200 JSON responses', async () => {
  const okCount = await fetchVisitorCount('https://api.example.test/visits', {
    fetchImpl: async () => new Response(JSON.stringify({ count: 1248 }), { status: 200 }),
  });
  assert.equal(okCount, 1248);

  const okVisits = await fetchVisitorCount('https://api.example.test/visits', {
    fetchImpl: async () => new Response(JSON.stringify({ visits: 42 }), { status: 200 }),
  });
  assert.equal(okVisits, 42);
});

test('returns null silently on malformed JSON, HTTP 500, or rejected fetch', async () => {
  const badJson = await fetchVisitorCount('https://api.example.test/visits', {
    fetchImpl: async () => new Response('{not json', { status: 200 }),
  });
  assert.equal(badJson, null);

  const serverError = await fetchVisitorCount('https://api.example.test/visits', {
    fetchImpl: async () => new Response(JSON.stringify({ count: 10 }), { status: 500 }),
  });
  assert.equal(serverError, null);

  const rejected = await fetchVisitorCount('https://api.example.test/visits', {
    fetchImpl: async () => {
      throw new Error('network down');
    },
  });
  assert.equal(rejected, null);
});

test('returns null without calling fetch when URL is blank or invalid', async () => {
  let called = false;
  const stub = async () => {
    called = true;
    return new Response(JSON.stringify({ count: 1 }), { status: 200 });
  };

  assert.equal(await fetchVisitorCount('', { fetchImpl: stub }), null);
  assert.equal(await fetchVisitorCount('   ', { fetchImpl: stub }), null);
  assert.equal(called, false);
});

test('aborts fetch after timeout and returns null', async () => {
  let aborted = false;
  const result = await fetchVisitorCount('https://api.example.test/visits', {
    timeoutMs: 50,
    fetchImpl: (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          aborted = true;
          reject(new DOMException('Aborted', 'AbortError'));
        });
      }),
  });

  assert.equal(aborted, true);
  assert.equal(result, null);
});
