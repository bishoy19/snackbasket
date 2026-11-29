'use client';

import { useStore } from '@/hooks/useStore';

/**
 * Accessible toast notification region: stays in a consistent landmark region,
 * pauses auto-dismiss while a user focuses inside it, and offers a keyboard-focusable
 * dismiss button.
 */
export function ToastRegion() {
  const { toast, dismissToast, pauseToast, resumeToast } = useStore();

  return (
    <div
      role="region"
      aria-label="Notifications"
      className="pointer-events-none fixed bottom-4 left-1/2 z-50 -translate-x-1/2 sm:bottom-6"
    >
      {toast && (
        <div
          role="status"
          aria-live="polite"
          onFocusCapture={pauseToast}
          onBlurCapture={resumeToast}
          onMouseEnter={pauseToast}
          onMouseLeave={resumeToast}
          className="pointer-events-auto flex max-w-[90vw] items-center gap-3 rounded-[5px] border border-white/25 bg-brand-green px-5 py-3 text-[13px] text-white shadow-[0_5px_25px_rgba(0,0,0,0.14)]"
        >
          <span>✓ {toast}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="ml-1 rounded px-1.5 py-0.5 text-xs text-white/80 hover:bg-white/15 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
