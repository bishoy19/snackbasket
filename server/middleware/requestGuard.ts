import { AppError } from '@/server/utils/errors';

interface RateLimitBucket {
  count: number;
  until: number;
}

const MAX_BODY_BYTES = 16384;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const buckets = new Map<string, RateLimitBucket>();

/** Verifies the request Origin header matches APP_ORIGIN or the request origin. */
export function verifyMutationOrigin(req: Request): void {
  const origin = req.headers.get('origin');
  const expected = process.env.APP_ORIGIN || new URL(req.url).origin;
  if (!origin || origin !== expected) {
    throw new AppError('Request origin is not allowed.', 403);
  }
}

/** Validates JSON Content-Type, enforces a 16 KB body limit, and parses JSON. */
export async function parseJsonBody(req: Request): Promise<unknown> {
  const contentType = req.headers.get('content-type');
  if (!contentType?.includes('application/json')) {
    throw new AppError('JSON required', 415);
  }

  const raw = await req.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
    throw new AppError('Request is too large', 413);
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw new AppError('Invalid JSON', 400);
  }
}

/** In-memory per-IP rate limiter for mutating endpoints. */
export function enforceRateLimit(req: Request): void {
  const now = Date.now();
  const key =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';

  for (const [entryKey, bucket] of buckets) {
    if (bucket.until < now) {
      buckets.delete(entryKey);
    }
  }

  const current = buckets.get(key) ?? {
    count: 0,
    until: now + RATE_WINDOW_MS,
  };
  current.count += 1;
  buckets.set(key, current);

  if (current.count > RATE_MAX_REQUESTS) {
    throw new AppError('Too many requests. Please wait a minute.', 429);
  }
}

/** Runs origin check, JSON parsing, and rate limiting in exact security order. */
export async function prepareMutationRequest(req: Request): Promise<unknown> {
  verifyMutationOrigin(req);
  const body = await parseJsonBody(req);
  enforceRateLimit(req);
  return body;
}
