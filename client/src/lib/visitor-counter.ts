const MAX_VISITOR_COUNT = 999_999_999;
const DEFAULT_TIMEOUT_MS = 4000;

export function parseVisitorCount(payload: unknown): number | null {
  if (typeof payload !== 'object' || payload === null) {
    return null;
  }

  const record = payload as Record<string, unknown>;
  const raw = 'count' in record ? record.count : record.visits;

  if (
    typeof raw !== 'number' ||
    !Number.isFinite(raw) ||
    !Number.isInteger(raw) ||
    raw < 0 ||
    raw > MAX_VISITOR_COUNT
  ) {
    return null;
  }

  return raw;
}

export interface FetchVisitorCountOptions {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

export async function fetchVisitorCount(
  url: string,
  options: FetchVisitorCountOptions = {},
): Promise<number | null> {
  const trimmed = url.trim();
  if (!trimmed) {
    return null;
  }

  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  if (typeof fetchImpl !== 'function') {
    return null;
  }

  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(trimmed, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      return null;
    }
    const data: unknown = await response.json();
    return parseVisitorCount(data);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
