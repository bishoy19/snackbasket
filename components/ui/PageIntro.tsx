import type { ReactNode } from 'react';

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <div className="mb-8 md:mb-11">
      <div className="mb-3 flex items-center gap-2 text-[8px] font-bold tracking-[1.5px] uppercase sm:mb-4 sm:text-[10px] sm:tracking-[2px]">
        <span>{eyebrow}</span>
      </div>
      <h1 className="mb-4 text-[44px] font-medium leading-[1.12] tracking-[-0.05em] text-ink md:text-[48px] lg:text-[58px]">
        {title}
      </h1>
      {description && (
        <p className="text-[14px] text-muted">{description}</p>
      )}
      {children}
    </div>
  );
}
