'use client';

import { useStore } from '@/hooks/useStore';

export function ModeBanner() {
  const { mode } = useStore();

  const label =
    mode === 'database'
      ? 'Learning project · Database connected · Demo orders only, no real payments or shipping'
      : mode === 'loading'
        ? 'Learning project · Loading catalog…'
        : 'Preview mode · Sample catalog · Accounts and checkout need MySQL setup';

  return (
    <div className="mode-bar bg-[#eeeee3] px-4 py-1.5 text-center text-[8px] tracking-[0.02em] text-[#68705d] sm:text-[10px]">
      {label}
    </div>
  );
}
