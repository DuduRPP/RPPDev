import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { resolveResumePdf } from '../src/lib/resume-pdf.ts';
import { resolveAssetPath, resolveRoutePath } from '../src/lib/paths.ts';

test('resolves route and asset paths under root and /RPPDev/ base paths', () => {
  assert.equal(resolveRoutePath('/', '/'), '/');
  assert.equal(resolveRoutePath('/resume/', '/'), '/resume/');
  assert.equal(resolveRoutePath('/ja/blog/', '/RPPDev/'), '/RPPDev/ja/blog/');
  assert.equal(resolveRoutePath('/', '/RPPDev'), '/RPPDev/');
  assert.equal(resolveAssetPath('/images/tech/aws.svg', '/'), '/images/tech/aws.svg');
  assert.equal(resolveAssetPath('/images/tech/aws.svg', '/RPPDev/'), '/RPPDev/images/tech/aws.svg');
});

test('returns available: true with prefixed href when PDF exists on disk', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'rppdev-pdf-'));
  try {
    await mkdir(join(dir, 'resume'), { recursive: true });
    await writeFile(join(dir, 'resume', 'resume-en.pdf'), '%PDF-1.4 fixture');

    assert.deepEqual(
      resolveResumePdf({ filename: 'resume-en.pdf', basePath: '/', publicDir: dir }),
      { available: true, href: '/resume/resume-en.pdf', downloadName: 'resume-en.pdf' },
    );

    assert.deepEqual(
      resolveResumePdf({ filename: 'resume-en.pdf', basePath: '/RPPDev/', publicDir: dir }),
      { available: true, href: '/RPPDev/resume/resume-en.pdf', downloadName: 'resume-en.pdf' },
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('returns available: false when PDF file is missing', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'rppdev-pdf-empty-'));
  try {
    assert.deepEqual(
      resolveResumePdf({ filename: 'resume-ja.pdf', basePath: '/', publicDir: dir }),
      { available: false, href: null, downloadName: null },
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('returns available: false for default repository public directory without PDFs', () => {
  const publicDir = fileURLToPath(new URL('../public', import.meta.url));
  assert.equal(
    resolveResumePdf({ filename: 'resume-en.pdf', basePath: '/', publicDir }).available,
    false,
  );
});

test('rejects blank and path-traversal filenames', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'rppdev-pdf-guard-'));
  try {
    await writeFile(join(dir, 'secret.pdf'), '%PDF-1.4');
    await mkdir(join(dir, 'resume', 'nested'), { recursive: true });
    await writeFile(join(dir, 'resume', 'nested', 'x.pdf'), '%PDF-1.4');

    for (const unsafe of ['', '   ', '../secret.pdf', 'nested/x.pdf', 'nested\\x.pdf', '..\\secret.pdf']) {
      assert.deepEqual(
        resolveResumePdf({ filename: unsafe, basePath: '/', publicDir: dir }),
        { available: false, href: null, downloadName: null },
        `Expected unsafe filename "${unsafe}" to be rejected`,
      );
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
