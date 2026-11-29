'use client';

import Link from 'next/link';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { OrderSummaryCard } from '@/components/cart/OrderSummaryCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageIntro } from '@/components/ui/PageIntro';
import { useCartPage } from '@/hooks/cart/useCartPage';

export function CartView() {
  const {
    ready,
    lines,
    totals,
    remainingForFreeShippingCents,
    handleRemove,
    handleQuantityChange,
  } = useCartPage();

  if (!ready) {
    return (
      <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
        Loading your basket…
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <PageIntro eyebrow="GOOD CHOICES, ALL ROUND" title="Your basket." />

      {lines.length === 0 ? (
        <EmptyState
          icon={
            <img src="/basket.svg" alt="" className="h-[90px] w-[90px]" />
          }
          title="A little empty, a lot of possibility."
          description="Your next favorite snack is waiting."
          actionHref="/shop"
          actionLabel="Explore the good stuff ↗"
        />
      ) : (
        <div className="grid grid-cols-1 gap-[35px] md:grid-cols-[1.7fr_1fr] md:gap-[7%]">
          <div>
            <div className="flex justify-between border-b border-line py-2.5 text-[8px] tracking-[1px] sm:text-[9px]">
              <span>THE GOOD STUFF</span>
              <span>QUANTITY · TOTAL</span>
            </div>

            {lines.map((line) => (
              <CartItemRow
                key={line.productId}
                line={line}
                onRemove={handleRemove}
                onQuantityChange={handleQuantityChange}
              />
            ))}

            <Link
              href="/shop"
              className="mt-[25px] inline-block border-b border-brand-green pb-[5px] whitespace-nowrap text-[12px]"
            >
              ← Keep exploring
            </Link>
          </div>

          <OrderSummaryCard
            totals={totals}
            remainingForFreeShippingCents={remainingForFreeShippingCents}
          />
        </div>
      )}
    </section>
  );
}
