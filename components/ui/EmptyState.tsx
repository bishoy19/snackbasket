import Link from 'next/link';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  actionHref?: string;
  actionLabel?: string;
  headingLevel?: 'h1' | 'h2';
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  actionHref,
  actionLabel,
  headingLevel = 'h2',
}: EmptyStateProps) {
  const Heading = headingLevel;

  return (
    <div className="px-5 py-16 text-center">
      {icon && (
        <div className="mb-3 flex justify-center text-[65px] leading-none">
          {icon}
        </div>
      )}
      <Heading className="my-4 text-[30px] font-medium tracking-[-0.05em] text-ink">
        {title}
      </Heading>
      {description && (
        <p className="mb-6 text-[15px] text-muted">{description}</p>
      )}
      {action}
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-1 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:gap-8"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
