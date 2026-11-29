import Link from 'next/link';
import { money } from '@/helpers/catalog/catalog.schema';

interface OrderSuccessPanelProps {
  orderId: string;
  totalCents: number;
}

export function OrderSuccessPanel({
  orderId,
  totalCents,
}: OrderSuccessPanelProps) {
  return (
    <div
      role="status"
      className="rounded-[6px] border border-[#cdd9c0] bg-[#e7eddf] p-[25px] sm:p-[35px]"
    >
      <h2 className="mb-6 text-[28px] font-medium tracking-[-0.05em]">
        A basket of good, saved.
      </h2>
      <p className="my-3 overflow-anywhere text-muted">
        Demo order: <b className="text-ink">{orderId}</b>
      </p>
      <p className="my-3 text-muted">Total: {money(totalCents)}</p>
      <p className="my-3 text-muted">
        No payment was taken. Nothing will be shipped.
      </p>
      <Link
        href="/account"
        className="mt-4 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover"
      >
        View your orders ↗
      </Link>
    </div>
  );
}
