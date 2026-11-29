import Link from 'next/link';
import { money } from '@/helpers/catalog/catalog.schema';
import type { OrderTotals } from '@/types/domain';

interface OrderSummaryCardProps {
  totals: OrderTotals;
  remainingForFreeShippingCents: number;
}

export function OrderSummaryCard({
  totals,
  remainingForFreeShippingCents,
}: OrderSummaryCardProps) {
  return (
    <aside className="self-start rounded-[5px] bg-surface-soft p-[23px] sm:p-[30px]">
      <h2 className="mb-[25px] text-[28px] font-medium tracking-[-0.05em]">
        A basket of good.
      </h2>

      <div className="my-[13px] flex justify-between text-[12px]">
        <span>Subtotal</span>
        <b>{money(totals.subtotalCents)}</b>
      </div>

      <div className="my-[13px] flex justify-between text-[12px]">
        <span>Sample shipping</span>
        <b>{totals.shippingCents ? money(totals.shippingCents) : 'On us'}</b>
      </div>

      <div className="summary-total my-5 flex justify-between gap-[15px] border-t border-line pt-[18px] text-[15px] text-ink">
        <span>Total (USD)</span>
        <b>{money(totals.totalCents)}</b>
      </div>

      <p className="my-5 text-[11px] text-muted">
        {totals.shippingCents
          ? `${money(remainingForFreeShippingCents)} away from sample free shipping.`
          : 'You unlocked sample free shipping.'}
      </p>

      <Link
        href="/checkout"
        className="mt-5 mb-[13px] flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover"
      >
        Continue to checkout ↗
      </Link>

      <small className="block text-[10px] leading-[1.8] text-muted">
        Educational project. No real payments or shipping. Tax is not
        calculated.
      </small>
    </aside>
  );
}
