import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { isAppError } from '@/server/utils/errors';
import { jsonNoStore } from '@/server/utils/response';

function isSequelizeUniqueError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    (error as { name?: unknown }).name === 'SequelizeUniqueConstraintError'
  );
}

/** Maps domain, validation, and database errors to safe HTTP responses. */
export function handleApiError(error: unknown): NextResponse<{ error: string }> {
  if (error instanceof ZodError) {
    return jsonNoStore(
      { error: error.issues.map((issue) => issue.message).join(' ') },
      400,
    );
  }

  if (isSequelizeUniqueError(error)) {
    return jsonNoStore(
      {
        error:
          'This request already exists. Check your account before retrying.',
      },
      409,
    );
  }

  if (isAppError(error)) {
    return jsonNoStore({ error: error.message }, error.status);
  }

  return jsonNoStore(
    {
      error:
        'The database could not complete the request. Check configuration and migrations; no success has been confirmed.',
    },
    503,
  );
}
