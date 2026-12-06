export function normalizeBasePath(basePath = '/'): string {
  const trimmed = basePath.trim();
  if (!trimmed || trimmed === '/') return '';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, '');
}

export function resolveRoutePath(routePath: string, basePath = '/'): string {
  const prefix = normalizeBasePath(basePath);
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${prefix}${normalized}`;
}

export function resolveAssetPath(assetPath: string, basePath = '/'): string {
  const prefix = normalizeBasePath(basePath);
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${prefix}${normalized}`;
}

export function resolveLocaleRoute(
  localePrefix: '' | '/ja' | '/pt-br',
  suffix: '' | 'resume/' | 'blog/',
  basePath = '/',
): string {
  const path = `${localePrefix}/${suffix}`;
  return resolveRoutePath(path, basePath);
}
