import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import en from '../locale/en.json' with { type: 'json' };
import zh from '../locale/zh.json' with { type: 'json' };

void test('English errors preserve ordered messages, native causes and literal diagnostics', async t => {
  const root = await mkdtemp(join(tmpdir(), 'dsh-locale-errors-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const lib = join(root, 'lib/locale'), catalogs = join(root, 'locale');
  await mkdir(lib, { recursive: true });
  await mkdir(catalogs);
  await writeFile(join(root, 'package.json'), '{"type":"module"}');
  for (const name of ['errors.js', 'shared.js']) {
    await copyFile(new URL('../lib/locale/' + name, import.meta.url), join(lib, name));
  }
  const { LocalizedError, describeFailure } = await import(pathToFileURL(join(lib, 'errors.js')).href) as typeof import('../src/locale/errors.ts');
  assert.equal(new LocalizedError('detail').message, 'detail');
  await writeFile(join(catalogs, 'en.json'), JSON.stringify({ messages: { title: 'Failed', detail: 'Missing {id}' } }));
  const native = new Error('original\n<&>');
  const inner = new LocalizedError('detail', { id: 12 });
  const cleanup = new SuppressedError(native, inner);
  const outer = new LocalizedError('title', undefined, { failures: [cleanup], cause: native });
  assert.equal(outer.cause, native);
  assert.deepEqual(describeFailure(outer), { error: 'Failed; Missing 12; ' + native.message,
    messages: [{ key: 'title' }, { key: 'detail', params: { id: 12 } }], diagnostic: native.message });
  assert.deepEqual(describeFailure(new AggregateError([inner, native], 'native group')).messages, inner.messages);
  assert.equal(new LocalizedError('title', undefined, { fallback: 'CLI text' }).message, 'CLI text');
});

void test('shipped catalogs contain bilingual messages, matching placeholders and localized detail documents', async () => {
  const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  for (const [catalog, detail] of [[en, 'README.md'], [zh, 'README.zh.md']] as const) {
    assert.equal(catalog.meta.detail, detail);
    assert.ok((await readFile(new URL('../' + detail, import.meta.url), 'utf8')).trim());
    assert.ok(catalog.messages && typeof catalog.messages === 'object' && !Array.isArray(catalog.messages));
    assert.ok(Object.keys(catalog.messages).length);
    for (const [key, value] of Object.entries(catalog.messages)) {
      assert.ok(key.trim() && typeof value === 'string' && value.trim(), key);
    }
  }
  assert.deepEqual(Object.keys(zh.messages).sort(), Object.keys(en.messages).sort());
  const chinese: Record<string, string> = zh.messages;
  for (const [key, text] of Object.entries(en.messages)) {
    assert.deepEqual(placeholders(chinese[key]!), placeholders(text), key);
  }
});
