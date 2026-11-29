import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ShopView } from '@/components/shop/ShopView';

export const metadata: Metadata = {
  title: 'Shop snacks',
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
          Loading snacks…
        </section>
      }
    >
      <ShopView />
    </Suspense>
  );
}
