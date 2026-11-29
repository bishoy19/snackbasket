'use client';

import { useCallback, useRef, useState } from 'react';

interface EventLike {
  preventDefault?: () => void;
}

function isEventLike(arg: unknown): arg is EventLike {
  return (
    typeof arg === 'object' &&
    arg !== null &&
    'preventDefault' in arg &&
    typeof (arg as EventLike).preventDefault === 'function'
  );
}

/**
 * Provides a synchronous ref-backed submission lock so double-clicks within
 * the same animation frame cannot dispatch duplicate writes.
 */
export function useSubmitLock() {
  const lockedRef = useRef(false);
  const [isLocked, setIsLocked] = useState(false);

  const runExclusive = useCallback(
    async <T>(task: () => Promise<T>): Promise<T | undefined> => {
      if (lockedRef.current) return undefined;
      lockedRef.current = true;
      setIsLocked(true);
      try {
        return await task();
      } finally {
        lockedRef.current = false;
        setIsLocked(false);
      }
    },
    [],
  );

  const exclusive = useCallback(
    <TArgs extends unknown[], TResult>(
      handler: (...args: TArgs) => Promise<TResult>,
    ) => {
      return async (...args: TArgs): Promise<TResult | undefined> => {
        if (lockedRef.current) {
          if (args.length > 0 && isEventLike(args[0])) {
            args[0].preventDefault?.();
          }
          return undefined;
        }
        return runExclusive(() => handler(...args));
      };
    },
    [runExclusive],
  );

  return { isLocked, runExclusive, exclusive };
}
