import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createStarterTemplate, validateProjectSpec } from '../scripts/add-project.mjs';

const execFileAsync = promisify(execFile);
const clientRoot = fileURLToPath(new URL('..', import.meta.url));
const cliPath = path.join(clientRoot, 'scripts', 'add-project.mjs');
const examplePath = path.join(clientRoot, 'scripts', 'project-template.example.json');
const realLocalesDir = path.join(clientRoot, 'src', 'content', 'locales');
const typesPath = path.join(clientRoot, 'src', 'content', 'portfolio-types.ts');
const diagramPath = path.join(clientRoot, 'src', 'components', 'ProjectDiagram.tsx');

async function runCli(args) {
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, [cliPath, ...args], {
      cwd: clientRoot,
      encoding: 'utf8',
    });
    return { status: 0, stdout, stderr };
  } catch (error) {
    return {
      status: typeof error.code === 'number' ? error.code : 1,
      stdout: error.stdout ?? '',
      stderr: error.stderr ?? '',
    };
  }
}

async function withTempDir(fn) {
  const dir = await mkdtemp(path.join(tmpdir(), 'rppdev-add-project-'));
  try {
    return await fn(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function makeValidSpec(overrides = {}) {
  return {
    id: 'ledger-api',
    badgeVariant: 'accent',
    links: {
      docs: 'https://docs.example.com/ledger',
      repo: 'https://github.com/DuduRPP/ledger-api',
      website: 'https://ledger.example.com',
      appStore: 'https://apps.apple.com/app/id123456',
      googlePlay: 'https://play.google.com/store/apps/details?id=dev.rpp.ledger',
    },
    locales: {
      en: {
        figureLabel: 'FIG. 05 · BACKEND API',
        badgeLabel: 'Shipped',
        title: 'Ledger API',
        summary:
          'Idempotent transaction ledger service with PostgreSQL constraints and OpenAPI documentation.',
        techLine: 'Python · Django · PostgreSQL · Docker',
        tags: [
          { label: 'Python' },
          { label: 'Django' },
          { label: 'PostgreSQL', dashed: false },
        ],
        actionLabel: 'Details',
        diagramCaption: 'github.com/DuduRPP/ledger-api',
        overview: 'REST service recording double-entry ledger mutations safely.',
        problem: 'Prevent duplicate postings when network retries arrive concurrently.',
        architecture: 'Uses unique idempotency keys and database-level balance checks.',
        highlights: [
          'Enforced idempotent POST semantics across retryable endpoints.',
          'Published typed OpenAPI schemas verified in CI.',
        ],
        gallery: [
          {
            id: 'ledger-service-diagram',
            label: '01 Service Flow',
            caption: 'Request flow through validation, ledger core, and PostgreSQL.',
            kind: 'diagram',
            diagramKey: 'service',
          },
        ],
      },
      ja: {
        figureLabel: 'FIG. 05 · バックエンドAPI',
        badgeLabel: '公開中',
        title: 'Ledger API',
        summary: 'PostgreSQL制約とOpenAPI仕様を備えたべき等トランザクション台帳サービス。',
        techLine: 'Python · Django · PostgreSQL · Docker',
        tags: [
          { label: 'Python' },
          { label: 'Django' },
          { label: 'PostgreSQL', dashed: false },
        ],
        actionLabel: '詳細',
        diagramCaption: 'github.com/DuduRPP/ledger-api',
        overview: '複式簿記の台帳更新を安全に記録するRESTサービス。',
        problem: '同時リトライ時の二重計上を防止すること。',
        architecture: '一意のべき等キーとDB制約で整合性を担保。',
        highlights: [
          '再試行可能なPOSTエンドポイントでべき等性を保証。',
          'CIで検証された型付きOpenAPI仕様を公開。',
        ],
        gallery: [
          {
            id: 'ledger-service-diagram',
            label: '01 サービス構成',
            caption: '検証・台帳コア・PostgreSQLへの処理フロー。',
            kind: 'diagram',
            diagramKey: 'service',
          },
        ],
      },
      'pt-BR': {
        figureLabel: 'FIG. 05 · API BACKEND',
        badgeLabel: 'Publicado',
        title: 'Ledger API',
        summary:
          'Serviço idempotente de livro-razão com restrições PostgreSQL e documentação OpenAPI.',
        techLine: 'Python · Django · PostgreSQL · Docker',
        tags: [
          { label: 'Python' },
          { label: 'Django' },
          { label: 'PostgreSQL', dashed: false },
        ],
        actionLabel: 'Detalhes',
        diagramCaption: 'github.com/DuduRPP/ledger-api',
        overview: 'Serviço REST que registra lançamentos contábeis com segurança.',
        problem: 'Evitar lançamentos duplicados quando retries chegam em paralelo.',
        architecture: 'Usa chaves de idempotência únicas e restrições no banco.',
        highlights: [
          'Semântica idempotente em endpoints POST sujeitos a retentativas.',
          'Esquema OpenAPI tipado e verificado no CI.',
        ],
        gallery: [
          {
            id: 'ledger-service-diagram',
            label: '01 Fluxo do Serviço',
            caption: 'Fluxo entre validação, núcleo contábil e PostgreSQL.',
            kind: 'diagram',
            diagramKey: 'service',
          },
        ],
      },
    },
    ...overrides,
  };
}

async function writeSpec(dir, name, spec) {
  const filePath = path.join(dir, name);
  await writeFile(filePath, JSON.stringify(spec, null, 2), 'utf8');
  return filePath;
}

async function copyRealLocales(dir) {
  const files = ['en.ts', 'ja.ts', 'pt-br.ts'];
  const snapshots = {};
  for (const file of files) {
    const content = await readFile(path.join(realLocalesDir, file), 'utf8');
    snapshots[file] = content;
    await writeFile(path.join(dir, file), content, 'utf8');
  }
  return snapshots;
}

test('validates project-template.example.json under --strict', async () => {
  const result = await runCli(['--validate', examplePath, '--strict']);
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test('--init scaffolds starter JSON, refuses overwrite without --force, and fails --strict', async () => {
  await withTempDir(async (dir) => {
    const starterPath = path.join(dir, 'starter.json');

    const initResult = await runCli(['--init', starterPath]);
    assert.equal(initResult.status, 0, initResult.stderr);

    const parsed = JSON.parse(await readFile(starterPath, 'utf8'));
    assert.ok(parsed.id);
    assert.ok(parsed.locales?.en);
    assert.ok(parsed.locales?.ja);
    assert.ok(parsed.locales?.['pt-BR']);

    const overwriteRefused = await runCli(['--init', starterPath]);
    assert.notEqual(overwriteRefused.status, 0);

    await writeFile(starterPath, '{"sentinel":true}', 'utf8');
    const stillProtected = await runCli(['--init', starterPath]);
    assert.notEqual(stillProtected.status, 0);
    assert.equal(await readFile(starterPath, 'utf8'), '{"sentinel":true}');

    const forced = await runCli(['--init', starterPath, '--force']);
    assert.equal(forced.status, 0, forced.stderr);

    const nonStrict = await runCli(['--validate', starterPath]);
    assert.equal(nonStrict.status, 0, nonStrict.stderr);

    const strict = await runCli(['--validate', starterPath, '--strict']);
    assert.notEqual(strict.status, 0);
    assert.match(strict.stderr, /TODO|REPLACE_ME/i);
  });
});

test('rejects invalid kebab-case slugs', () => {
  for (const badId of ['Bad_Slug', 'MyProject', '-leading', 'trailing-', 'two words']) {
    const result = validateProjectSpec(makeValidSpec({ id: badId }), { strict: true });
    assert.equal(result.valid, false, `Expected rejection for id="${badId}"`);
    assert.match(result.errors.join('\n'), /kebab-case|id/i);
  }
});

test('validates https-only URLs and allowed link keys', () => {
  for (const badUrl of [
    'http://example.com',
    'not-a-url',
    'mailto:a@b.com',
    'javascript:alert(1)',
  ]) {
    const result = validateProjectSpec(makeValidSpec({ links: { website: badUrl } }), { strict: true });
    assert.equal(result.valid, false, `Expected rejection for URL="${badUrl}"`);
    assert.match(result.errors.join('\n'), /https/i);
  }

  const unknownKeyRes = validateProjectSpec(
    makeValidSpec({ links: { github: 'https://github.com/DuduRPP/example' } }),
    { strict: true },
  );
  assert.equal(unknownKeyRes.valid, false);
  assert.match(unknownKeyRes.errors.join('\n'), /github|unknown/i);

  assert.equal(validateProjectSpec(makeValidSpec({ links: {} }), { strict: true }).valid, true);
  assert.equal(validateProjectSpec(makeValidSpec(), { strict: true }).valid, true);
});

test('enforces summary length, tag count, and highlight count caps', () => {
  const exact220 = makeValidSpec();
  exact220.locales.en.summary = 'a'.repeat(220);
  assert.equal(validateProjectSpec(exact220, { strict: true }).valid, true);

  const tooLong = makeValidSpec();
  tooLong.locales.en.summary = 'a'.repeat(221);
  const tooLongRes = validateProjectSpec(tooLong, { strict: true });
  assert.equal(tooLongRes.valid, false);
  assert.match(tooLongRes.errors.join('\n'), /220|summary/i);

  const oneTag = makeValidSpec();
  for (const locale of ['en', 'ja', 'pt-BR']) {
    oneTag.locales[locale].tags = [{ label: 'Rust' }];
  }
  const oneTagRes = validateProjectSpec(oneTag, { strict: true });
  assert.equal(oneTagRes.valid, false);
  assert.match(oneTagRes.errors.join('\n'), /tags/i);

  const sevenTags = makeValidSpec();
  for (const locale of ['en', 'ja', 'pt-BR']) {
    sevenTags.locales[locale].tags = Array.from({ length: 7 }, (_, i) => ({ label: `Tag${i + 1}` }));
  }
  const sevenTagsRes = validateProjectSpec(sevenTags, { strict: true });
  assert.equal(sevenTagsRes.valid, false);
  assert.match(sevenTagsRes.errors.join('\n'), /tags/i);

  const oneHighlight = makeValidSpec();
  for (const locale of ['en', 'ja', 'pt-BR']) {
    oneHighlight.locales[locale].highlights = ['Only one bullet.'];
  }
  const oneHlRes = validateProjectSpec(oneHighlight, { strict: true });
  assert.equal(oneHlRes.valid, false);
  assert.match(oneHlRes.errors.join('\n'), /highlights/i);

  const sixHighlights = makeValidSpec();
  for (const locale of ['en', 'ja', 'pt-BR']) {
    sixHighlights.locales[locale].highlights = Array.from(
      { length: 6 },
      (_, i) => `Bullet ${i + 1}.`,
    );
  }
  const sixHlRes = validateProjectSpec(sixHighlights, { strict: true });
  assert.equal(sixHlRes.valid, false);
  assert.match(sixHlRes.errors.join('\n'), /highlights/i);
});

test('enforces tri-locale parity across en, ja, and pt-BR', () => {
  const missingJa = makeValidSpec();
  delete missingJa.locales.ja;
  const missingJaRes = validateProjectSpec(missingJa);
  assert.equal(missingJaRes.valid, false);
  assert.match(missingJaRes.errors.join('\n'), /missing required locale/i);

  const wrongCase = makeValidSpec();
  wrongCase.locales['pt-br'] = wrongCase.locales['pt-BR'];
  delete wrongCase.locales['pt-BR'];
  const wrongCaseRes = validateProjectSpec(wrongCase);
  assert.equal(wrongCaseRes.valid, false);
  assert.match(wrongCaseRes.errors.join('\n'), /pt-BR|unexpected locale/i);

  const tagCountMismatch = makeValidSpec();
  tagCountMismatch.locales.ja.tags.push({ label: 'Docker' });
  const tagCountRes = validateProjectSpec(tagCountMismatch);
  assert.equal(tagCountRes.valid, false);
  assert.match(tagCountRes.errors.join('\n'), /tags.*does not match/i);

  const tagDashedMismatch = makeValidSpec();
  tagDashedMismatch.locales['pt-BR'].tags[2].dashed = true;
  const tagDashedRes = validateProjectSpec(tagDashedMismatch);
  assert.equal(tagDashedRes.valid, false);
  assert.match(tagDashedRes.errors.join('\n'), /dashed.*does not match/i);

  const highlightMismatch = makeValidSpec();
  highlightMismatch.locales.ja.highlights.push('追加のポイント。');
  const hlMismatchRes = validateProjectSpec(highlightMismatch);
  assert.equal(hlMismatchRes.valid, false);
  assert.match(hlMismatchRes.errors.join('\n'), /highlights.*does not match/i);

  const galleryMismatch = makeValidSpec();
  galleryMismatch.locales['pt-BR'].gallery[0].diagramKey = 'pipeline';
  const galMismatchRes = validateProjectSpec(galleryMismatch);
  assert.equal(galMismatchRes.valid, false);
  assert.match(galMismatchRes.errors.join('\n'), /diagramKey.*does not match/i);
});

test('validates screenshot metadata when kind is screenshot', () => {
  const baseShot = {
    id: 'ledger-ui',
    label: '02 Interface',
    caption: 'API explorer screen.',
    kind: 'screenshot',
    imageSrc: '/images/projects/ledger-ui.webp',
    imageAlt: 'Ledger API explorer showing transaction entries.',
    width: 1280,
    height: 800,
  };

  const valid = makeValidSpec();
  for (const locale of ['en', 'ja', 'pt-BR']) {
    valid.locales[locale].gallery.push({ ...baseShot });
  }
  assert.equal(validateProjectSpec(valid, { strict: true }).valid, true);

  const badCases = [
    [{ ...baseShot, imageSrc: undefined }, /imageSrc/i],
    [{ ...baseShot, imageSrc: 'https://cdn.example.com/shot.webp' }, /imageSrc/i],
    [{ ...baseShot, imageSrc: '/images/../secret.png' }, /imageSrc/i],
    [{ ...baseShot, imageAlt: '   ' }, /imageAlt/i],
    [{ ...baseShot, width: 1280.5 }, /width/i],
    [{ ...baseShot, height: 0 }, /height/i],
  ];

  for (let i = 0; i < badCases.length; i += 1) {
    const [shot, pattern] = badCases[i];
    const spec = makeValidSpec();
    for (const locale of ['en', 'ja', 'pt-BR']) {
      spec.locales[locale].gallery.push({ ...shot });
    }
    const res = validateProjectSpec(spec, { strict: true });
    assert.equal(res.valid, false, `Expected screenshot failure for case ${i}`);
    assert.match(res.errors.join('\n'), pattern);
  }
});

test('enforces repository guardrails (EU/UE, na SiDi, accented résumé, strict markers)', () => {
  const euSpec = makeValidSpec();
  euSpec.locales.en.overview = 'Available in EU regions.';
  const euRes = validateProjectSpec(euSpec);
  assert.equal(euRes.valid, false);
  assert.match(euRes.errors.join('\n'), /EU/);

  const ueSpec = makeValidSpec();
  ueSpec.locales['pt-BR'].overview = 'Relocação para UE.';
  const ueRes = validateProjectSpec(ueSpec);
  assert.equal(ueRes.valid, false);
  assert.match(ueRes.errors.join('\n'), /UE/);

  const sidiSpec = makeValidSpec();
  sidiSpec.locales['pt-BR'].problem = 'Atuando na SiDi em Campinas.';
  const sidiRes = validateProjectSpec(sidiSpec);
  assert.equal(sidiRes.valid, false);
  assert.match(sidiRes.errors.join('\n'), /no SiDi/i);

  const resumeSpec = makeValidSpec();
  resumeSpec.locales.en.summary = 'Interactive résumé companion service.';
  const resumeRes = validateProjectSpec(resumeSpec);
  assert.equal(resumeRes.valid, false);
  assert.match(resumeRes.errors.join('\n'), /Resume/i);

  for (const marker of ['TODO', 'TBD', 'FIXME', 'REPLACE_ME']) {
    const markerSpec = makeValidSpec();
    markerSpec.locales.en.problem = `Needs ${marker} details.`;
    const res = validateProjectSpec(markerSpec, { strict: true });
    assert.equal(res.valid, false, `Expected strict failure for marker ${marker}`);
    assert.match(res.errors.join('\n'), new RegExp(marker, 'i'));
  }
});

test('--print emits escaped TypeScript blocks for all three locales in canonical link order', async () => {
  await withTempDir(async (dir) => {
    const spec = makeValidSpec();
    spec.locales.en.overview = "Brazil's first line\\next\nsecond line.";
    const specPath = await writeSpec(dir, 'print.json', spec);
    const result = await runCli(['--print', specPath, '--strict']);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /\/\/ --- en \(/);
    assert.match(result.stdout, /\/\/ --- ja \(/);
    assert.match(result.stdout, /\/\/ --- pt-BR \(/);
    assert.ok(result.stdout.includes("overview: 'Brazil\\'s first line\\\\next\\nsecond line.',"));

    const websiteIdx = result.stdout.indexOf("website: 'https://ledger.example.com'");
    const repoIdx = result.stdout.indexOf("repo: 'https://github.com/DuduRPP/ledger-api'");
    const googlePlayIdx = result.stdout.indexOf("googlePlay: 'https://play.google.com/store/apps/details?id=dev.rpp.ledger'");
    const appStoreIdx = result.stdout.indexOf("appStore: 'https://apps.apple.com/app/id123456'");
    const docsIdx = result.stdout.indexOf("docs: 'https://docs.example.com/ledger'");
    assert.ok(
      websiteIdx > -1 &&
        websiteIdx < repoIdx &&
        repoIdx < googlePlayIdx &&
        googlePlayIdx < appStoreIdx &&
        appStoreIdx < docsIdx,
      'Expected canonical link order website -> repo -> googlePlay -> appStore -> docs',
    );
  });
});

test('--write detects duplicates, supports --dry-run, inserts cleanly, and fails atomically', async () => {
  await withTempDir(async (dir) => {
    const duplicateSpec = await writeSpec(dir, 'dup.json', makeValidSpec({ id: 'shamu' }));
    const dupRes = await runCli(['--write', duplicateSpec, '--dry-run', '--strict']);
    assert.notEqual(dupRes.status, 0);
    assert.match(dupRes.stderr, /duplicate|shamu/i);

    const localesCopyDir = path.join(dir, 'locales');
    await mkdir(localesCopyDir);
    const originals = await copyRealLocales(localesCopyDir);

    const specPath = await writeSpec(dir, 'new-project.json', makeValidSpec());

    const dryRun = await runCli(['--write', specPath, '--locales-dir', localesCopyDir, '--dry-run', '--strict']);
    assert.equal(dryRun.status, 0, dryRun.stderr);
    for (const file of ['en.ts', 'ja.ts', 'pt-br.ts']) {
      assert.equal(await readFile(path.join(localesCopyDir, file), 'utf8'), originals[file]);
    }

    const writeRes = await runCli(['--write', specPath, '--locales-dir', localesCopyDir, '--strict']);
    assert.equal(writeRes.status, 0, writeRes.stderr);
    for (const file of ['en.ts', 'ja.ts', 'pt-br.ts']) {
      const updated = await readFile(path.join(localesCopyDir, file), 'utf8');
      assert.ok(updated.includes("id: 'ledger-api',"), `Expected inserted id in ${file}`);
      assert.match(updated, /id: 'ledger-api',[\s\S]*?\r?\n    \],\r?\n    modal: \{/);
      const originalHadCrlf = originals[file].includes('\r\n');
      if (originalHadCrlf) {
        const insertedIdx = updated.indexOf("id: 'ledger-api',");
        const slice = updated.slice(insertedIdx, insertedIdx + 120);
        assert.ok(slice.includes('\r\n'), `Expected preserved CRLF line endings in ${file}`);
      }
    }

    const secondWrite = await runCli(['--write', specPath, '--locales-dir', localesCopyDir, '--strict']);
    assert.notEqual(secondWrite.status, 0);
    assert.match(secondWrite.stderr, /duplicate|ledger-api/i);

    const brokenDir = path.join(dir, 'broken-locales');
    await mkdir(brokenDir);
    const brokenOriginals = await copyRealLocales(brokenDir);
    const alteredJa = brokenOriginals['ja.ts'].replace('    modal: {', '    modalChanged: {');
    await writeFile(path.join(brokenDir, 'ja.ts'), alteredJa, 'utf8');

    const failedWrite = await runCli(['--write', specPath, '--locales-dir', brokenDir, '--strict']);
    assert.notEqual(failedWrite.status, 0);
    assert.equal(await readFile(path.join(brokenDir, 'en.ts'), 'utf8'), brokenOriginals['en.ts']);
    assert.equal(await readFile(path.join(brokenDir, 'ja.ts'), 'utf8'), alteredJa);
    assert.equal(await readFile(path.join(brokenDir, 'pt-br.ts'), 'utf8'), brokenOriginals['pt-br.ts']);
  });
});

test('widens portfolio-types.ts and adds generic schematic presets to ProjectDiagram.tsx', async () => {
  const typesSource = await readFile(typesPath, 'utf8');
  assert.match(typesSource, /export type KnownProjectId\b/);
  assert.match(typesSource, /export type ProjectDiagramPreset\b/);
  assert.match(typesSource, /export type ProjectDiagramKey\b/);
  assert.match(typesSource, /id:\s*KnownProjectId \| \(string & \{\}\);/);
  assert.match(typesSource, /diagramKey\?:\s*ProjectDiagramKey;/);

  const diagramSource = await readFile(diagramPath, 'utf8');
  for (const variant of [
    'shamu',
    'rppdev',
    'django-api',
    'spring-boot-api',
    'service',
    'pipeline',
    'app',
    'architecture',
  ]) {
    assert.ok(diagramSource.includes(`'${variant}'`), `Missing preset '${variant}' in ProjectDiagram.tsx`);
  }
});

test('rejects falsy and non-object locale entries without crashing --print', async () => {
  const allBad = makeValidSpec({ locales: { en: null, ja: false, 'pt-BR': '' } });
  const allBadRes = validateProjectSpec(allBad, { strict: true });
  assert.equal(allBadRes.valid, false);
  assert.match(allBadRes.errors.join('\n'), /locales\.en.*must be an object/i);
  assert.match(allBadRes.errors.join('\n'), /locales\.ja.*must be an object/i);
  assert.match(allBadRes.errors.join('\n'), /locales\.pt-BR.*must be an object/i);

  const partialBad = makeValidSpec();
  partialBad.locales.ja = null;
  const partialRes = validateProjectSpec(partialBad, { strict: true });
  assert.equal(partialRes.valid, false);
  assert.match(partialRes.errors.join('\n'), /locales\.ja.*must be an object/i);

  await withTempDir(async (dir) => {
    const nullLocalesSpec = await writeSpec(
      dir,
      'null-locales.json',
      makeValidSpec({ locales: { en: null, ja: null, 'pt-BR': null } }),
    );
    const printRes = await runCli(['--print', nullLocalesSpec, '--strict']);
    assert.notEqual(printRes.status, 0);
    assert.match(printRes.stderr, /must be an object/i);
    assert.doesNotMatch(printRes.stderr, /TypeError/i);
  });
});

test('rejects hyphenated replace-me starter placeholders under --strict', () => {
  const starter = createStarterTemplate();
  const cases = [
    ['id', () => makeValidSpec({ id: starter.id }), /id.*replace-me/i],
    ['links.repo', () => makeValidSpec({ links: { repo: starter.links.repo } }), /links\.repo.*replace-me/i],
    [
      'diagramCaption',
      () => {
        const spec = makeValidSpec();
        spec.locales.en.diagramCaption = starter.locales.en.diagramCaption;
        return spec;
      },
      /diagramCaption.*replace-me/i,
    ],
    [
      'gallery.id',
      () => {
        const spec = makeValidSpec();
        for (const locale of ['en', 'ja', 'pt-BR']) {
          spec.locales[locale].gallery[0].id = starter.locales[locale].gallery[0].id;
        }
        return spec;
      },
      /gallery\[0\]\.id.*replace-me/i,
    ],
    [
      'gallery.diagramKey',
      () => {
        const spec = makeValidSpec();
        for (const locale of ['en', 'ja', 'pt-BR']) {
          spec.locales[locale].gallery[0].diagramKey = 'replace-me';
        }
        return spec;
      },
      /diagramKey.*replace-me/i,
    ],
    [
      'gallery.imageSrc',
      () => {
        const spec = makeValidSpec();
        for (const locale of ['en', 'ja', 'pt-BR']) {
          spec.locales[locale].gallery.push({
            id: 'shot-placeholder',
            label: '02 Shot',
            caption: 'Placeholder screenshot check.',
            kind: 'screenshot',
            imageSrc: '/images/projects/replace-me.webp',
            imageAlt: 'Screenshot preview.',
            width: 1280,
            height: 800,
          });
        }
        return spec;
      },
      /imageSrc.*replace-me/i,
    ],
  ];

  for (const [label, buildSpec, pattern] of cases) {
    const res = validateProjectSpec(buildSpec(), { strict: true });
    assert.equal(res.valid, false, `Expected strict rejection for ${label}`);
    assert.match(res.errors.join('\n'), pattern);
  }

  const proseCleaned = createStarterTemplate();
  const clean = makeValidSpec().locales;
  for (const locale of ['en', 'ja', 'pt-BR']) {
    proseCleaned.locales[locale] = {
      ...clean[locale],
      diagramCaption: proseCleaned.locales[locale].diagramCaption,
      gallery: [
        {
          ...clean[locale].gallery[0],
          id: proseCleaned.locales[locale].gallery[0].id,
        },
      ],
    };
  }
  const proseCleanedRes = validateProjectSpec(proseCleaned, { strict: true });
  assert.equal(proseCleanedRes.valid, false);
  assert.match(proseCleanedRes.errors.join('\n'), /replace-me/i);
});

test('requires at least one diagram slide per locale gallery', () => {
  const shotOnly = makeValidSpec();
  for (const locale of ['en', 'ja', 'pt-BR']) {
    shotOnly.locales[locale].gallery = [
      {
        id: 'ledger-ui',
        label: '01 Interface',
        caption: 'API explorer screen.',
        kind: 'screenshot',
        imageSrc: '/images/projects/ledger-ui.webp',
        imageAlt: 'Ledger API explorer showing transaction entries.',
        width: 1280,
        height: 800,
      },
    ];
  }
  const res = validateProjectSpec(shotOnly, { strict: true });
  assert.equal(res.valid, false);
  assert.match(res.errors.join('\n'), /diagram/i);
});

test('rejects whitespace-padded URLs, whitespace in image paths, and bare /images/ prefix', () => {
  for (const badUrl of [' https://example.com ', 'https://exam\nple.com']) {
    const res = validateProjectSpec(makeValidSpec({ links: { website: badUrl } }), { strict: true });
    assert.equal(res.valid, false, `Expected rejection for URL ${JSON.stringify(badUrl)}`);
    assert.match(res.errors.join('\n'), /https/i);
  }

  for (const badSrc of ['/images/', ' /images/projects/a.webp ', '/images/projects/a b.webp']) {
    const spec = makeValidSpec();
    for (const locale of ['en', 'ja', 'pt-BR']) {
      spec.locales[locale].gallery.push({
        id: 'ledger-ui',
        label: '02 Interface',
        caption: 'API explorer screen.',
        kind: 'screenshot',
        imageSrc: badSrc,
        imageAlt: 'Ledger API explorer.',
        width: 1280,
        height: 800,
      });
    }
    const res = validateProjectSpec(spec, { strict: true });
    assert.equal(res.valid, false, `Expected rejection for imageSrc ${JSON.stringify(badSrc)}`);
    assert.match(res.errors.join('\n'), /imageSrc/i);
  }
});
