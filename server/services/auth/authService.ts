import bcrypt from 'bcryptjs';
import { loginSchema, registerSchema } from '@/helpers/auth/auth.schema';
import { getDb } from '@/server/models';
import { AppError } from '@/server/utils/errors';
import {
  clearSession,
  createSession,
  readSession,
} from '@/server/utils/session';
import type { SessionUser } from '@/types/domain';

export async function getCurrentUser(): Promise<SessionUser | null> {
  const claims = await readSession();
  if (!claims) return null;
  const id = Number(claims.sub);
  if (!Number.isInteger(id)) return null;
  return { id, name: claims.name, email: claims.email };
}

export async function registerUser(payload: unknown): Promise<SessionUser> {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new AppError(
      'Configure AUTH_SECRET before creating accounts.',
      503,
    );
  }

  const input = registerSchema.parse(payload);
  const db = getDb();
  const existing = await db.User.findOne({ where: { email: input.email } });
  if (existing) {
    throw new AppError('Unable to create this account. Try signing in.', 409);
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await db.User.create({
    name: input.name,
    email: input.email,
    passwordHash,
  });

  const identity: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };
  await createSession(identity);
  return identity;
}

export async function loginUser(payload: unknown): Promise<SessionUser> {
  const input = loginSchema.parse(payload);
  const db = getDb();
  const user = await db.User.findOne({ where: { email: input.email } });

  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new AppError('Email or password is incorrect.', 401);
  }

  const identity: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };
  await createSession(identity);
  return identity;
}

export async function logoutUser(): Promise<void> {
  await clearSession();
}
