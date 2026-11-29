'use client';

import type { ReactNode } from 'react';
import { GlobalAlert } from '@/components/ui/GlobalAlert';
import { useStoreState } from '@/hooks/store/useStoreState';
import { StoreContext } from '@/hooks/useStore';

export function StoreProvider({ children }: { children: ReactNode }) {
  const storeValue = useStoreState();

  return (
    <StoreContext.Provider value={storeValue}>
      {children}
      <GlobalAlert />
    </StoreContext.Provider>
  );
}
