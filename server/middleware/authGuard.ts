import { AppError } from '@/server/utils/errors';
import { readSession, type SessionClaims } from '@/server/utils/session';

/** Requires an authenticated JWT session or throws 401. */
export async function requireSessionUser(
  unauthorizedMessage: string,
): Promise<SessionClaims> {
  const claims = await readSession();
  if (!claims) {
    throw new AppError(unauthorizedMessage, 401);
  }
  return claims;
}
