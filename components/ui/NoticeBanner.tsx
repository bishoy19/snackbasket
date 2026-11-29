import type { ReactNode } from 'react';

interface NoticeBannerProps {
  children: ReactNode;
  large?: boolean;
  className?: string;
}

export function NoticeBanner({
  children,
  large = false,
  className = '',
}: NoticeBannerProps) {
  return (
    <div
      className={`my-5 rounded-[5px] border border-notice-border bg-notice-bg text-[12px] leading-[1.8] text-notice-text ${
        large ? 'p-8' : 'px-5 py-4'
      } ${className}`}
    >
      {children}
    </div>
  );
}
