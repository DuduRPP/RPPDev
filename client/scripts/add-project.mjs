import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const LOCALES = ['en', 'ja', 'pt-BR'];
const LOCALE_FILES = {
  en: 'en.ts',
  ja: 'ja.ts',
  'pt-BR': 'pt-br.ts',
};
const LINK_KEYS = ['website', 'repo', 'googlePlay', 'appStore', 'docs'];
const BADGE_VARIANTS = new Set(['accent', 'dashed', 'muted']);
const GALLERY_KINDS = new Set(['diagram', 'screenshot']);
const REQUIRED_TEXT_FIELDS = [
  'figureLabel',
  'badgeLabel',
  'title',
  'summary',
  'techLine',
  'actionLabel',
  'diagramCaption',
  'overview',
  'problem',
  'architecture',
];

const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EU_UE_RE = /\b(EU|UE)\b/;
const NA_SIDI_RE = /\bna SiDi\b/i;
const ACCENTED_RESUME_RE = /résum[eé]|resumé/i;
const STRICT_MARKER_RE = /\b(TODO|TBD|FIXME|REPLACE[_-]ME)\b/i;
const PROJECTS_OPEN_RE = /\r?\n  projects: \{[\s\S]*?\r?\n    items: \[\r?\n/g;
const ITEMS_CLOSE_RE = /\r?\n    \],\r?\n    modal: \{/g;
const ITEM_ID_RE = /^[ ]{8}id:\s*['"]([^'"]+)['"]/gm;

const defaultLocalesDir = fileURLToPath(new URL('../src/content/locales', import.meta.url));

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isSafeImagePath(value) {
  return (
    typeof value === 'string' &&
    value === value.trim() &&
    !/\s/.test(value) &&
    value.startsWith('/images/') &&
    value.length > '/images/'.length &&
    !value.endsWith('/') &&
    !value.includes('..') &&
    !value.includes('\\') &&
    !/^https?:\/\//i.test(value)
  );
}

function isValidHttpsUrl(value) {
  if (typeof value !== 'string' || value !== value.trim() || /\s/.test(value)) {
    return false;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

function escapeTsString(value) {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll("'", "\\'")
    .replaceAll('\r', '\\r')
    .replaceAll('\n', '\\n')
    .replaceAll('\t', '\\t')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029');
}

function q(value) {
  return `'${escapeTsString(value)}'`;
}

function checkTextGuardrails(value, label, locale, strict, errors) {
  if (typeof value !== 'string') return;
  if (EU_UE_RE.test(value)) {
    errors.push(`${label}: avoid "EU"/"UE"; use "Europe" / "欧州" / "Europa".`);
  }
  if (NA_SIDI_RE.test(value)) {
    errors.push(`${label}: use masculine "no SiDi", never feminine "na SiDi".`);
  }
  if (locale === 'en' && ACCENTED_RESUME_RE.test(value)) {
    errors.push(`${label}: use plain "Resume" without accents in English copy.`);
  }
  if (strict && STRICT_MARKER_RE.test(value)) {
    const match = value.match(STRICT_MARKER_RE);
    errors.push(`${label}: unfilled placeholder marker "${match[0]}" is forbidden under --strict.`);
  }
}

export function createStarterTemplate() {
  return {
    id: 'replace-me-project-slug',
    badgeVariant: 'dashed',
    links: {
      repo: 'https://github.com/DuduRPP/replace-me-repo',
    },
    locales: {
      en: {
        figureLabel: 'FIG. 05 · DOMAIN',
        badgeLabel: 'In progress',
        title: 'REPLACE_ME Project Title',
        summary:
          'TODO: Write an outcome-first summary (max 220 chars) stating what the project does and its verified scope.',
        techLine: 'Language · Framework · Database · Tooling',
        tags: [{ label: 'Language' }, { label: 'Framework' }, { label: 'Planned', dashed: true }],
        actionLabel: 'Details',
        diagramCaption: 'github.com/DuduRPP/replace-me-repo',
        overview: 'TODO: Describe what the system delivers and who uses it.',
        problem: 'TODO: Explain the concrete engineering constraint or failure mode addressed.',
        architecture: 'TODO: Summarize core components, data flow, and key trade-offs.',
        highlights: [
          'TODO: Add first verified technical outcome or invariant.',
          'TODO: Add second verified architecture, test, or CI detail.',
        ],
        gallery: [
          {
            id: 'replace-me-diagram',
            label: '01 Architecture',
            caption: 'TODO: Caption explaining the diagram.',
            kind: 'diagram',
            diagramKey: 'architecture',
          },
        ],
      },
      ja: {
        figureLabel: 'FIG. 05 · ドメイン',
        badgeLabel: '開発中',
        title: 'REPLACE_ME プロジェクト名',
        summary: 'TODO: 成果と検証済みスコープを簡潔に説明する要約（220文字以内）。',
        techLine: '言語 · フレームワーク · DB · ツール',
        tags: [{ label: '言語' }, { label: 'フレームワーク' }, { label: '予定', dashed: true }],
        actionLabel: '詳細',
        diagramCaption: 'github.com/DuduRPP/replace-me-repo',
        overview: 'TODO: システムの概要と利用対象を記載。',
        problem: 'TODO: 解決する技術課題や制約を記載。',
        architecture: 'TODO: 主要構成・データフロー・トレードオフを記載。',
        highlights: [
          'TODO: 検証済みの技術ポイント1。',
          'TODO: 検証済みの設計・テスト・CIポイント2。',
        ],
        gallery: [
          {
            id: 'replace-me-diagram',
            label: '01 構成図',
            caption: 'TODO: 構成図の説明。',
            kind: 'diagram',
            diagramKey: 'architecture',
          },
        ],
      },
      'pt-BR': {
        figureLabel: 'FIG. 05 · DOMÍNIO',
        badgeLabel: 'Em progresso',
        title: 'REPLACE_ME Título do Projeto',
        summary:
          'TODO: Resumo focado em resultado (máx. 220 caracteres) descrevendo o escopo verificado.',
        techLine: 'Linguagem · Framework · Banco · Ferramentas',
        tags: [{ label: 'Linguagem' }, { label: 'Framework' }, { label: 'Planejado', dashed: true }],
        actionLabel: 'Detalhes',
        diagramCaption: 'github.com/DuduRPP/replace-me-repo',
        overview: 'TODO: Descreva o que o sistema entrega e quem utiliza.',
        problem: 'TODO: Explique a restrição técnica ou problema resolvido.',
        architecture: 'TODO: Resuma componentes, fluxo de dados e decisões.',
        highlights: [
          'TODO: Primeiro resultado técnico ou invariante verificado.',
          'TODO: Segundo detalhe verificado de arquitetura, testes ou CI.',
        ],
        gallery: [
          {
            id: 'replace-me-diagram',
            label: '01 Arquitetura',
            caption: 'TODO: Legenda explicando o diagrama.',
            kind: 'diagram',
            diagramKey: 'architecture',
          },
        ],
      },
    },
  };
}

export function validateProjectSpec(spec, { strict = false } = {}) {
  const errors = [];
  if (!isPlainObject(spec)) {
    return { valid: false, errors: ['Spec root must be a JSON object.'] };
  }

  if (!isNonEmptyString(spec.id) || !KEBAB_RE.test(spec.id)) {
    errors.push('id: must be a non-empty kebab-case slug (e.g. "ledger-api").');
  } else if (strict && STRICT_MARKER_RE.test(spec.id)) {
    errors.push(`id: contains unfilled placeholder marker in "${spec.id}".`);
  }

  if (!BADGE_VARIANTS.has(spec.badgeVariant)) {
    errors.push('badgeVariant: must be one of "accent", "dashed", or "muted".');
  }

  if (spec.isPlaceholder !== undefined && typeof spec.isPlaceholder !== 'boolean') {
    errors.push('isPlaceholder: must be a boolean when provided.');
  }

  if (spec.placeholderIcon !== undefined) {
    if (!isPlainObject(spec.placeholderIcon)) {
      errors.push('placeholderIcon: must be an object with "light" and optional "dark" paths.');
    } else {
      if (!isSafeImagePath(spec.placeholderIcon.light)) {
        errors.push('placeholderIcon.light: must be a safe local path starting with "/images/".');
      }
      if (
        spec.placeholderIcon.dark !== undefined &&
        !isSafeImagePath(spec.placeholderIcon.dark)
      ) {
        errors.push('placeholderIcon.dark: must be a safe local path starting with "/images/".');
      }
      if (strict) {
        checkTextGuardrails(spec.placeholderIcon.light, 'placeholderIcon.light', 'en', true, errors);
        checkTextGuardrails(spec.placeholderIcon.dark, 'placeholderIcon.dark', 'en', true, errors);
      }
    }
  }

  if (!isPlainObject(spec.links)) {
    errors.push('links: must be an object (may be empty "{}").');
  } else {
    const allowedLinks = new Set(LINK_KEYS);
    for (const [key, value] of Object.entries(spec.links)) {
      if (!allowedLinks.has(key)) {
        errors.push(`links.${key}: unknown link key (allowed: ${LINK_KEYS.join(', ')}).`);
        continue;
      }
      if (value === undefined) continue;
      if (!isValidHttpsUrl(value)) {
        errors.push(`links.${key}: must be a valid https:// URL.`);
      } else if (strict && STRICT_MARKER_RE.test(value)) {
        errors.push(`links.${key}: contains unfilled placeholder marker in "${value}".`);
      }
    }
  }

  if (!isPlainObject(spec.locales)) {
    errors.push('locales: must be an object with exact keys "en", "ja", and "pt-BR".');
    return { valid: errors.length === 0, errors };
  }

  const localeKeys = Object.keys(spec.locales);
  const expectedLocales = new Set(LOCALES);
  for (const key of localeKeys) {
    if (!expectedLocales.has(key)) {
      errors.push(`locales.${key}: unexpected locale key (exact keys required: ${LOCALES.join(', ')}).`);
    }
  }

  const validLocaleObjects = {};
  for (const locale of LOCALES) {
    if (!Object.prototype.hasOwnProperty.call(spec.locales, locale)) {
      errors.push(`locales.${locale}: missing required locale entry.`);
      continue;
    }
    const entry = spec.locales[locale];
    if (!isPlainObject(entry)) {
      errors.push(`locales.${locale}: must be an object.`);
      continue;
    }
    validLocaleObjects[locale] = entry;

    for (const field of REQUIRED_TEXT_FIELDS) {
      const value = entry[field];
      const fieldPath = `locales.${locale}.${field}`;
      if (!isNonEmptyString(value)) {
        errors.push(`${fieldPath}: must be a non-empty string.`);
        continue;
      }
      if (field === 'summary' && value.trim().length > 220) {
        errors.push(`${fieldPath}: must be <= 220 characters (got ${value.trim().length}).`);
      }
      checkTextGuardrails(value, fieldPath, locale, strict, errors);
    }

    if (!Array.isArray(entry.tags) || entry.tags.length < 2 || entry.tags.length > 6) {
      errors.push(`locales.${locale}.tags: must contain between 2 and 6 items.`);
    } else {
      const seenLabels = new Set();
      entry.tags.forEach((tag, idx) => {
        const tagPath = `locales.${locale}.tags[${idx}]`;
        if (!isPlainObject(tag) || !isNonEmptyString(tag.label)) {
          errors.push(`${tagPath}.label: must be a non-empty string.`);
          return;
        }
        const trimmed = tag.label.trim();
        if (trimmed.length > 40) {
          errors.push(`${tagPath}.label: must be <= 40 characters (got ${trimmed.length}).`);
        }
        if (seenLabels.has(trimmed)) {
          errors.push(`${tagPath}.label: duplicate tag "${trimmed}".`);
        }
        seenLabels.add(trimmed);
        if (tag.dashed !== undefined && typeof tag.dashed !== 'boolean') {
          errors.push(`${tagPath}.dashed: must be a boolean when provided.`);
        }
        checkTextGuardrails(tag.label, `${tagPath}.label`, locale, strict, errors);
      });
    }

    if (
      !Array.isArray(entry.highlights) ||
      entry.highlights.length < 2 ||
      entry.highlights.length > 5
    ) {
      errors.push(`locales.${locale}.highlights: must contain between 2 and 5 bullets.`);
    } else {
      entry.highlights.forEach((bullet, idx) => {
        const bulletPath = `locales.${locale}.highlights[${idx}]`;
        if (!isNonEmptyString(bullet)) {
          errors.push(`${bulletPath}: must be a non-empty string.`);
          return;
        }
        checkTextGuardrails(bullet, bulletPath, locale, strict, errors);
      });
    }

    if (!Array.isArray(entry.gallery) || entry.gallery.length < 1) {
      errors.push(`locales.${locale}.gallery: must contain at least 1 slide.`);
    } else {
      if (!entry.gallery.some((slide) => isPlainObject(slide) && slide.kind === 'diagram')) {
        errors.push(
          `locales.${locale}.gallery: must include at least 1 "diagram" slide for the Architecture tab.`,
        );
      }
      const seenIds = new Set();
      entry.gallery.forEach((slide, idx) => {
        const slidePath = `locales.${locale}.gallery[${idx}]`;
        if (!isPlainObject(slide)) {
          errors.push(`${slidePath}: must be an object.`);
          return;
        }
        if (!isNonEmptyString(slide.id) || !KEBAB_RE.test(slide.id)) {
          errors.push(`${slidePath}.id: must be a non-empty kebab-case slug.`);
        } else if (seenIds.has(slide.id)) {
          errors.push(`${slidePath}.id: duplicate gallery slide id "${slide.id}".`);
        } else {
          seenIds.add(slide.id);
          if (strict && STRICT_MARKER_RE.test(slide.id)) {
            errors.push(`${slidePath}.id: contains unfilled placeholder marker in "${slide.id}".`);
          }
        }
        if (!isNonEmptyString(slide.label)) {
          errors.push(`${slidePath}.label: must be a non-empty string.`);
        } else {
          checkTextGuardrails(slide.label, `${slidePath}.label`, locale, strict, errors);
        }
        if (!isNonEmptyString(slide.caption)) {
          errors.push(`${slidePath}.caption: must be a non-empty string.`);
        } else {
          checkTextGuardrails(slide.caption, `${slidePath}.caption`, locale, strict, errors);
        }
        if (!GALLERY_KINDS.has(slide.kind)) {
          errors.push(`${slidePath}.kind: must be "diagram" or "screenshot".`);
          return;
        }
        if (slide.kind === 'diagram') {
          if (!isNonEmptyString(slide.diagramKey) || !KEBAB_RE.test(slide.diagramKey)) {
            errors.push(`${slidePath}.diagramKey: must be a non-empty kebab-case string.`);
          } else if (strict && STRICT_MARKER_RE.test(slide.diagramKey)) {
            errors.push(
              `${slidePath}.diagramKey: contains unfilled placeholder marker in "${slide.diagramKey}".`,
            );
          }
          return;
        }
        if (!isSafeImagePath(slide.imageSrc)) {
          errors.push(`${slidePath}.imageSrc: must be a safe local path starting with "/images/".`);
        } else if (strict && STRICT_MARKER_RE.test(slide.imageSrc)) {
          errors.push(
            `${slidePath}.imageSrc: contains unfilled placeholder marker in "${slide.imageSrc}".`,
          );
        }
        if (!isNonEmptyString(slide.imageAlt)) {
          errors.push(`${slidePath}.imageAlt: must be a non-empty string for screenshots.`);
        } else {
          checkTextGuardrails(slide.imageAlt, `${slidePath}.imageAlt`, locale, strict, errors);
        }
        if (!Number.isInteger(slide.width) || slide.width <= 0) {
          errors.push(`${slidePath}.width: must be a positive integer for screenshots.`);
        }
        if (!Number.isInteger(slide.height) || slide.height <= 0) {
          errors.push(`${slidePath}.height: must be a positive integer for screenshots.`);
        }
      });
    }
  }

  const base = validLocaleObjects.en;
  if (base) {
    for (const locale of ['ja', 'pt-BR']) {
      const current = validLocaleObjects[locale];
      if (!current) continue;

      if (Array.isArray(base.tags) && Array.isArray(current.tags)) {
        if (current.tags.length !== base.tags.length) {
          errors.push(
            `locales.${locale}.tags: length ${current.tags.length} does not match en length ${base.tags.length}.`,
          );
        } else {
          base.tags.forEach((baseTag, idx) => {
            if (Boolean(current.tags[idx]?.dashed) !== Boolean(baseTag?.dashed)) {
              errors.push(`locales.${locale}.tags[${idx}].dashed: does not match en parity.`);
            }
          });
        }
      }

      if (
        Array.isArray(base.highlights) &&
        Array.isArray(current.highlights) &&
        current.highlights.length !== base.highlights.length
      ) {
        errors.push(
          `locales.${locale}.highlights: length ${current.highlights.length} does not match en length ${base.highlights.length}.`,
        );
      }

      if (Array.isArray(base.gallery) && Array.isArray(current.gallery)) {
        if (current.gallery.length !== base.gallery.length) {
          errors.push(
            `locales.${locale}.gallery: length ${current.gallery.length} does not match en length ${base.gallery.length}.`,
          );
        } else {
          base.gallery.forEach((baseSlide, idx) => {
            const curSlide = current.gallery[idx];
            for (const key of ['id', 'kind', 'diagramKey', 'imageSrc', 'width', 'height']) {
              if (curSlide?.[key] !== baseSlide?.[key]) {
                errors.push(
                  `locales.${locale}.gallery[${idx}].${key}: value ${JSON.stringify(curSlide?.[key])} does not match en ${JSON.stringify(baseSlide?.[key])}.`,
                );
              }
            }
          });
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function renderProjectItemTs(spec, locale, eol = '\n') {
  const entry = spec.locales[locale];
  const lines = [
    '      {',
    `        id: ${q(spec.id)},`,
    `        figureLabel: ${q(entry.figureLabel)},`,
    `        badgeLabel: ${q(entry.badgeLabel)},`,
    `        badgeVariant: ${q(spec.badgeVariant)},`,
    `        title: ${q(entry.title)},`,
    `        summary: ${q(entry.summary)},`,
    `        techLine: ${q(entry.techLine)},`,
  ];

  lines.push('        tags: [');
  for (const tag of entry.tags) {
    lines.push(
      tag.dashed
        ? `          { label: ${q(tag.label)}, dashed: true },`
        : `          { label: ${q(tag.label)} },`,
    );
  }
  lines.push('        ],');
  lines.push(`        actionLabel: ${q(entry.actionLabel)},`);

  if (spec.isPlaceholder !== undefined) {
    lines.push(`        isPlaceholder: ${spec.isPlaceholder},`);
  }
  if (spec.placeholderIcon) {
    const iconParts = [`light: ${q(spec.placeholderIcon.light)}`];
    if (spec.placeholderIcon.dark) {
      iconParts.push(`dark: ${q(spec.placeholderIcon.dark)}`);
    }
    lines.push(`        placeholderIcon: { ${iconParts.join(', ')} },`);
  }

  lines.push(`        diagramCaption: ${q(entry.diagramCaption)},`);
  lines.push(`        overview: ${q(entry.overview)},`);
  lines.push(`        problem: ${q(entry.problem)},`);
  lines.push(`        architecture: ${q(entry.architecture)},`);

  lines.push('        highlights: [');
  for (const bullet of entry.highlights) {
    lines.push(`          ${q(bullet)},`);
  }
  lines.push('        ],');

  lines.push('        gallery: [');
  for (const slide of entry.gallery) {
    lines.push('          {');
    lines.push(`            id: ${q(slide.id)},`);
    lines.push(`            label: ${q(slide.label)},`);
    lines.push(`            caption: ${q(slide.caption)},`);
    lines.push(`            kind: ${q(slide.kind)},`);
    if (slide.kind === 'diagram') {
      lines.push(`            diagramKey: ${q(slide.diagramKey)},`);
    } else {
      lines.push(`            imageSrc: ${q(slide.imageSrc)},`);
      lines.push(`            imageAlt: ${q(slide.imageAlt)},`);
      lines.push(`            width: ${slide.width},`);
      lines.push(`            height: ${slide.height},`);
    }
    lines.push('          },');
  }
  lines.push('        ],');

  const orderedLinks = LINK_KEYS.filter((key) => spec.links[key] !== undefined);
  if (orderedLinks.length === 0) {
    lines.push('        links: {},');
  } else {
    lines.push('        links: {');
    for (const key of orderedLinks) {
      lines.push(`          ${key}: ${q(spec.links[key])},`);
    }
    lines.push('        },');
  }

  lines.push('      },');
  return lines.join(eol);
}

export function renderAllLocalesTs(spec) {
  return LOCALES.map((locale) => {
    const header = `// --- ${locale} (client/src/content/locales/${LOCALE_FILES[locale]}) ---`;
    return `${header}\n${renderProjectItemTs(spec, locale, '\n')}`;
  }).join('\n\n');
}

function locateProjectsItems(content, fileName) {
  const openMatches = [...content.matchAll(PROJECTS_OPEN_RE)];
  if (openMatches.length !== 1) {
    return { error: `${fileName}: expected exactly 1 projects.items opening block (found ${openMatches.length}).` };
  }
  const openMatch = openMatches[0];
  const bodyStart = openMatch.index + openMatch[0].length;
  const tail = content.slice(bodyStart);
  const closeMatches = [...tail.matchAll(ITEMS_CLOSE_RE)];
  if (closeMatches.length !== 1) {
    return { error: `${fileName}: expected exactly 1 projects.items closing block before modal (found ${closeMatches.length}).` };
  }
  const closeIndex = bodyStart + closeMatches[0].index;
  const itemsBody = content.slice(bodyStart, closeIndex);
  const trimmedBody = itemsBody.trimEnd();
  if (trimmedBody.length > 0 && !trimmedBody.endsWith('},')) {
    return { error: `${fileName}: projects.items entries must end with "}," before insertion.` };
  }
  const ids = [...itemsBody.matchAll(ITEM_ID_RE)].map((match) => match[1]);
  return { closeIndex, ids };
}

export async function writeProjectToLocales(spec, { localesDir = defaultLocalesDir, dryRun = false } = {}) {
  const loaded = await Promise.all(
    LOCALES.map(async (locale) => {
      const fileName = LOCALE_FILES[locale];
      const filePath = path.join(localesDir, fileName);
      const content = await readFile(filePath, 'utf8');
      return { locale, fileName, filePath, content };
    }),
  );

  const errors = [];
  const plans = [];

  for (const item of loaded) {
    const located = locateProjectsItems(item.content, item.fileName);
    if (located.error) {
      errors.push(located.error);
      continue;
    }
    if (located.ids.includes(spec.id)) {
      errors.push(`${item.fileName}: duplicate project id "${spec.id}" already exists.`);
      continue;
    }
    const eol = item.content.includes('\r\n') ? '\r\n' : '\n';
    const block = renderProjectItemTs(spec, item.locale, eol);
    const updated = item.content.slice(0, located.closeIndex) + eol + block + item.content.slice(located.closeIndex);
    plans.push({ fileName: item.fileName, filePath: item.filePath, updated });
  }

  if (errors.length > 0) {
    return { ok: false, errors, updatedFiles: [] };
  }

  if (!dryRun) {
    for (const plan of plans) {
      await writeFile(plan.filePath, plan.updated, 'utf8');
    }
  }

  return {
    ok: true,
    errors: [],
    updatedFiles: plans.map((plan) => plan.filePath),
    dryRun,
  };
}

function formatUsage() {
  return [
    'Usage: npm run add-project -- <command> <file.json> [options]',
    '',
    'Commands:',
    '  --init <path>       Write a starter JSON template (use --force to overwrite)',
    '  --validate <path>   Validate a project JSON spec',
    '  --print <path>      Validate and print escaped TypeScript blocks for en, ja, pt-BR',
    '  --write <path>      Validate and insert into client/src/content/locales/*.ts',
    '',
    'Options:',
    '  --strict            Reject TODO/TBD/FIXME/REPLACE_ME placeholders',
    '  --dry-run           Preview --write without modifying locale files',
    '  --force             Allow --init to overwrite an existing file',
    '  --locales-dir <dir> Override target locales directory for --write',
    '  -h, --help          Show this help message',
  ].join('\n');
}

function parseArgs(argv) {
  const options = {
    command: null,
    target: null,
    strict: false,
    dryRun: false,
    force: false,
    localesDir: defaultLocalesDir,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--strict') {
      options.strict = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--force') {
      options.force = true;
    } else if (arg === '--locales-dir') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        return { error: 'Missing value for --locales-dir.' };
      }
      options.localesDir = path.resolve(next);
      i += 1;
    } else if (arg === '--init' || arg === '--validate' || arg === '--print' || arg === '--write') {
      if (options.command) {
        return { error: `Specify only one command (got both --${options.command} and ${arg}).` };
      }
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        return { error: `Missing file path for ${arg}.` };
      }
      options.command = arg.slice(2);
      options.target = path.resolve(next);
      i += 1;
    } else {
      return { error: `Unknown argument: ${arg}` };
    }
  }

  if (!options.help && !options.command) {
    return { error: 'Missing command. Use --init, --validate, --print, or --write.' };
  }
  return { options };
}

async function readSpecFile(filePath) {
  const raw = await readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

export async function runCli(argv) {
  const parsed = parseArgs(argv);
  if (parsed.error) {
    console.error(`Error: ${parsed.error}\n\n${formatUsage()}`);
    return 1;
  }

  const { options } = parsed;
  if (options.help) {
    console.log(formatUsage());
    return 0;
  }

  if (options.command === 'init') {
    if (existsSync(options.target) && !options.force) {
      console.error(`Refusing to overwrite existing file: ${options.target} (pass --force to overwrite).`);
      return 1;
    }
    await mkdir(path.dirname(options.target), { recursive: true });
    await writeFile(options.target, `${JSON.stringify(createStarterTemplate(), null, 2)}\n`, 'utf8');
    console.log(`Scaffolded starter spec at ${options.target}`);
    return 0;
  }

  let spec;
  try {
    spec = await readSpecFile(options.target);
  } catch (error) {
    console.error(`Failed to read JSON spec ${options.target}: ${error.message}`);
    return 1;
  }

  const validation = validateProjectSpec(spec, { strict: options.strict });
  if (!validation.valid) {
    console.error(`Validation failed (${validation.errors.length} error(s)):`);
    validation.errors.forEach((err, idx) => console.error(`  ${idx + 1}. ${err}`));
    return 1;
  }

  if (options.command === 'validate') {
    const mode = options.strict ? 'strict' : 'standard';
    console.log(`Valid project spec "${spec.id}" (${mode}, en/ja/pt-BR parity verified).`);
    return 0;
  }

  if (options.command === 'print') {
    console.log(renderAllLocalesTs(spec));
    return 0;
  }

  let result;
  try {
    result = await writeProjectToLocales(spec, {
      localesDir: options.localesDir,
      dryRun: options.dryRun,
    });
  } catch (error) {
    console.error(`Failed to update locales in ${options.localesDir}: ${error.message}`);
    return 1;
  }

  if (!result.ok) {
    console.error(`Write aborted (${result.errors.length} error(s), no files modified):`);
    result.errors.forEach((err, idx) => console.error(`  ${idx + 1}. ${err}`));
    return 1;
  }

  const verb = options.dryRun ? 'Dry run passed; would update' : 'Inserted';
  console.log(`${verb} "${spec.id}" in:`);
  for (const filePath of result.updatedFiles) {
    console.log(`  - ${filePath}`);
  }
  return 0;
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  runCli(process.argv.slice(2)).then(
    (code) => {
      process.exitCode = code;
    },
    (error) => {
      console.error(error?.message ?? String(error));
      process.exitCode = 1;
    },
  );
}
