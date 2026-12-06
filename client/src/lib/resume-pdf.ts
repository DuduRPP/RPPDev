import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveAssetPath } from './paths.ts';

export type ResumePdfMetadata =
  | { available: true; href: string; downloadName: string }
  | { available: false; href: null; downloadName: null };

export interface ResolveResumePdfOptions {
  filename: string;
  basePath?: string;
  publicDir?: string;
}

const DEFAULT_PUBLIC_DIR = fileURLToPath(new URL('../../public', import.meta.url));

export function resolveResumePdf({
  filename,
  basePath = '/',
  publicDir = DEFAULT_PUBLIC_DIR,
}: ResolveResumePdfOptions): ResumePdfMetadata {
  const safeName = filename.trim();
  if (!safeName || safeName.includes('/') || safeName.includes('\\') || safeName.includes('..')) {
    return { available: false, href: null, downloadName: null };
  }

  const filePath = join(publicDir, 'resume', safeName);
  if (!existsSync(filePath)) {
    return { available: false, href: null, downloadName: null };
  }

  return {
    available: true,
    href: resolveAssetPath(`/resume/${safeName}`, basePath),
    downloadName: safeName,
  };
}
