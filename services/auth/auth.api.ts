import type { LoginInput, RegisterInput } from '@/helpers/auth/auth.schema';
import { getJson, postJson } from '@/services/apiClient';
import type { SessionUser } from '@/types/domain';

export interface AuthResponse {
  user: SessionUser | null;
}

export interface SignedInResponse {
  user: SessionUser;
}

export function fetchSessionUser(): Promise<AuthResponse> {
  return getJson<AuthResponse>('/api/auth/me');
}

export function postRegister(payload: RegisterInput): Promise<SignedInResponse> {
  return postJson<SignedInResponse>('/api/auth/register', payload);
}

export function postLogin(payload: LoginInput): Promise<SignedInResponse> {
  return postJson<SignedInResponse>('/api/auth/login', payload);
}

export function postLogout(): Promise<{ ok: boolean }> {
  return postJson<{ ok: boolean }>('/api/auth/logout', {});
}
