'use client';

import { ProductGrid } from '@/components/catalog/ProductGrid';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageIntro } from '@/components/ui/PageIntro';
import { useWishlistPage } from '@/hooks/wishlist/useWishlistPage';

export function WishlistView() {
  const { savedProducts } = useWishlistPage();

  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="FOR ANOTHER HAPPY MOMENT"
        title="Your little favorites."
        description="Saved on this device. Ready when you are."
      />

      {savedProducts.length > 0 ? (
        <ProductGrid products={savedProducts} />
      ) : (
        <EmptyState
          icon={<span aria-hidden="true">♡</span>}
          title="Save something lovely."
          description="Tap the heart on a snack to keep it here."
          actionHref="/shop"
          actionLabel="Find a favorite ↗"
        />
      )}
    </section>
  );
}
