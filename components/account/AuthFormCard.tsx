import type { FormEvent } from 'react';
import type { CatalogMode } from '@/types/domain';

interface AuthFormCardProps {
  mode: CatalogMode;
  isRegisterMode: boolean;
  busy: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onToggleMode: () => void;
}

export function AuthFormCard({
  mode,
  isRegisterMode,
  busy,
  onSubmit,
  onToggleMode,
}: AuthFormCardProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mt-[25px] rounded-[6px] border border-line bg-white px-[18px] py-[23px] sm:p-[25px] lg:p-[35px]"
    >
      <h2 className="mb-[25px] text-[28px] font-medium tracking-[-0.05em]">
        {isRegisterMode ? 'Make yourself at home.' : 'A familiar face.'}
      </h2>

      {isRegisterMode && (
        <div className="mb-5 flex flex-col gap-[7px]">
          <label htmlFor="auth-name" className="text-[12px]">
            Your name
          </label>
          <input
            id="auth-name"
            name="name"
            type="text"
            minLength={2}
            maxLength={100}
            required
            autoComplete="name"
            className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
          />
        </div>
      )}

      <div className="mb-5 flex flex-col gap-[7px]">
        <label htmlFor="auth-email" className="text-[12px]">
          Email address
        </label>
        <input
          id="auth-email"
          name="email"
          type="email"
          maxLength={254}
          required
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
        />
      </div>

      <div className="mb-5 flex flex-col gap-[7px]">
        <label htmlFor="auth-password" className="text-[12px]">
          Password
        </label>
        <input
          id="auth-password"
          name="password"
          type="password"
          minLength={isRegisterMode ? 12 : 1}
          maxLength={72}
          required
          aria-describedby={isRegisterMode ? 'auth-password-help' : undefined}
          autoComplete={isRegisterMode ? 'new-password' : 'current-password'}
          className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
        />
        {isRegisterMode && (
          <small
            id="auth-password-help"
            className="mt-[5px] block text-[10px] text-muted"
          >
            At least 12 characters. Use a test-only password for this project.
          </small>
        )}
      </div>

      <button
        type="submit"
        disabled={busy || mode !== 'database'}
        className="mt-4 flex min-h-[49px] w-full items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[11px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:text-[12px]"
      >
        {busy
          ? 'One moment…'
          : isRegisterMode
            ? 'Create account ↗'
            : 'Sign in ↗'}
      </button>

      <button
        type="button"
        onClick={onToggleMode}
        className="mx-auto mt-[25px] block border-0 border-b border-current bg-transparent p-0 text-[11px] text-muted hover:text-ink"
      >
        {isRegisterMode
          ? 'Already a regular? Sign in'
          : 'New around here? Create an account'}
      </button>
    </form>
  );
}
