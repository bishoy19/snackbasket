import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import { cookies } from 'next/headers';
import { AppError } from '@/server/utils/errors';

const SESSION_COOKIE_NAME = 'snack-session';
const SESSION_ISSUER = 'snackbasket';
const SESSION_AUDIENCE = 'snackbasket-user';
const SESSION_TTL_SECONDS = 604800;

export interface SessionClaims extends JWTPayload {
  sub: string;
  name: string;
  email: string;
}

export interface SessionIdentity {
  id: number;
  name: string;
  email: string;
}

function getSigningKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new AppError(
      'Set AUTH_SECRET to a random value of at least 32 characters.',
      503,
    );
  }
  return new TextEncoder().encode(secret);
}

/** Reads and verifies the HTTP-only JWT session cookie, returning null when absent or invalid. */
export async function readSession(): Promise<SessionClaims | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSigningKey(), {
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
      algorithms: ['HS256'],
    });
    if (
      typeof payload.sub !== 'string' ||
      typeof payload.name !== 'string' ||
      typeof payload.email !== 'string'
    ) {
      return null;
    }
    return payload as SessionClaims;
  } catch {
    return null;
  }
}

/** Signs a 7-day JWT and attaches it as an HTTP-only session cookie. */
export async function createSession(user: SessionIdentity): Promise<void> {
  const token = await new SignJWT({ name: user.name, email: user.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(user.id))
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSigningKey());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

/** Clears the session cookie. */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
