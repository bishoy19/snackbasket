const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const inFlightRequests = new Map<string, Promise<Response>>();

function serializeBody(body: BodyInit | null | undefined): string {
  if (!body) return '';
  if (typeof body === 'string') return body;
  if (body instanceof URLSearchParams) return body.toString();
  if (body instanceof FormData) {
    const entries: Array<[string, string]> = [];
    body.forEach((value, key) => {
      entries.push([
        key,
        typeof value === 'string'
          ? value
          : `file:${value.name}:${value.size}:${value.type}`,
      ]);
    });
    return JSON.stringify(entries);
  }
  return '[binary-body]';
}

export function buildDedupKey(url: string, init?: RequestInit): string {
  const method = (init?.method ?? 'GET').toUpperCase();
  return `${method}:${url}:${serializeBody(init?.body)}`;
}

/**
 * Deduplicates identical in-flight mutating requests (method + URL + body).
 * The key is removed as soon as the request settles so subsequent retries and
 * toggles always execute normally.
 */
export async function dedupedFetch(
  url: string,
  init?: RequestInit,
): Promise<Response> {
  const method = (init?.method ?? 'GET').toUpperCase();
  if (!MUTATING_METHODS.has(method)) {
    return fetch(url, init);
  }

  const key = buildDedupKey(url, init);
  const existing = inFlightRequests.get(key);
  if (existing) {
    const response = await existing;
    return response.clone();
  }

  const promise = fetch(url, init).finally(() => {
    inFlightRequests.delete(key);
  });
  inFlightRequests.set(key, promise);

  const response = await promise;
  return response.clone();
}
