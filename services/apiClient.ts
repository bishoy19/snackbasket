import { dedupedFetch } from '@/services/requestDedup';

interface ErrorPayload {
  error?: string;
}

async function parseJsonResponse<T>(
  response: Response,
  fallbackError: string,
): Promise<T> {
  const data = (await response.json()) as T & ErrorPayload;
  if (!response.ok) {
    throw new Error(data.error || fallbackError);
  }
  return data;
}

export async function getJson<T>(
  path: string,
  fallbackError = 'Something went wrong. Please try again.',
): Promise<T> {
  const response = await dedupedFetch(path, { method: 'GET' });
  return parseJsonResponse<T>(response, fallbackError);
}

export async function postJson<T>(
  path: string,
  body: unknown,
  fallbackError = 'Something went wrong. Please try again.',
): Promise<T> {
  const response = await dedupedFetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return parseJsonResponse<T>(response, fallbackError);
}
