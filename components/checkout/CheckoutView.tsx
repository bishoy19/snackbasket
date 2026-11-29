'use client';

import Link from 'next/link';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSuccessPanel } from '@/components/checkout/OrderSuccessPanel';
import { EmptyState } from '@/components/ui/EmptyState';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { PageIntro } from '@/components/ui/PageIntro';
import { useCheckoutPage } from '@/hooks/checkout/useCheckoutPage';

export function CheckoutView() {
  const {
    mode,
    user,
    cartLength,
    totals,
    error,
    busy,
    completedOrder,
    idempotencyKey,
    handleSubmit,
  } = useCheckoutPage();

  return (
    <section className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <PageIntro eyebrow="ONE LAST LITTLE STEP" title="Checkout." />

      {completedOrder ? (
        <OrderSuccessPanel
          orderId={completedOrder.id}
          totalCents={completedOrder.totalCents}
        />
      ) : mode !== 'database' ? (
        <NoticeBanner large>
          <h2 className="mb-[18px] text-[29px] font-medium tracking-[-0.05em]">
            Checkout is not connected yet.
          </h2>
          <p>
            You can browse and build a basket in preview mode. Configure
            MySQL/TiDB and run the migration to place a demo order. No order has
            been saved.
          </p>
          <Link
            href="/cart"
            className="mt-4 inline-block border-b border-brand-green pb-[5px] text-[12px]"
          >
            ← Back to basket
          </Link>
        </NoticeBanner>
      ) : !user ? (
        <EmptyState
          title="Sign in to check out."
          description="Your basket will stay on this device."
          actionHref="/account"
          actionLabel="Sign in or create an account ↗"
        />
      ) : cartLength === 0 ? (
        <EmptyState
          title="Your basket is empty."
          actionHref="/shop"
          actionLabel="Find something good ↗"
        />
      ) : (
        <>
          <NoticeBanner>
            Demo checkout only. Do not enter real personal or card details. No
            online payment is collected. Use fictional shipping information for
            testing.
          </NoticeBanner>
          <CheckoutForm
            totals={totals}
            error={error}
            busy={busy}
            readyToSubmit={Boolean(idempotencyKey)}
            onSubmit={handleSubmit}
          />
        </>
      )}
    </section>
  );
}
