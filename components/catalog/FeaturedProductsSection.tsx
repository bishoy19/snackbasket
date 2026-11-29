'use client';

import Link from 'next/link';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { useStore } from '@/hooks/useStore';

export function FeaturedProductsSection() {
  const { products } = useStore();

  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <div className="mb-9 flex items-start justify-between gap-3 md:items-end md:gap-6">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[8px] font-bold tracking-[1.5px] uppercase sm:text-[10px] sm:tracking-[2px]">
            THE EVERYDAY FAVORITES
          </div>
          <h2 className="max-w-[235px] text-[26px] font-medium leading-[1.12] tracking-[-0.05em] sm:max-w-[340px] md:max-w-none md:text-[28px] lg:text-[32px]">
            Good things come in snack sizes.
          </h2>
        </div>
        <Link
          href="/shop"
          className="mt-6 min-w-[65px] border-b border-brand-green pb-[5px] text-right text-[9px] sm:mt-0 sm:min-w-0 sm:whitespace-nowrap sm:text-[12px]"
        >
          Shop all snacks ↗
        </Link>
      </div>

      <ProductGrid products={products.slice(0, 4)} />
    </section>
  );
}
