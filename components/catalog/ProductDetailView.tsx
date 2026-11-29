'use client';

import Link from 'next/link';
import { PackageArt } from '@/components/catalog/PackageArt';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { EmptyState } from '@/components/ui/EmptyState';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { getSwatchBgClass, money } from '@/helpers/catalog/catalog.schema';
import { useProductDetail } from '@/hooks/catalog/useProductDetail';

export function ProductDetailView({ slug }: { slug: string }) {
  const {
    product,
    relatedProducts,
    isSaved,
    handleAddToCart,
    handleToggleWishlist,
  } = useProductDetail(slug);

  if (!product) {
    return (
      <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%]">
        <EmptyState
          title="Snack not found"
          headingLevel="h1"
          actionHref="/shop"
          actionLabel="Back to shop"
        />
      </section>
    );
  }

  const bgClass = getSwatchBgClass(product.color);

  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <div className="mb-9 text-[11px] text-muted">
        <Link href="/shop" className="hover:text-ink">
          All snacks
        </Link>{' '}
        / {product.category} / {product.name}
      </div>

      <div className="mb-11 grid grid-cols-1 items-center gap-[30px] md:mb-20 md:grid-cols-2 md:gap-[8%]">
        <div
          className={`relative grid h-[390px] place-items-center overflow-hidden rounded-[6px] md:h-[400px] lg:h-[520px] ${bgClass}`}
        >
          <PackageArt
            name={product.name}
            emoji={product.emoji}
            subtitle={`A LITTLE EVERYDAY GOOD · ${product.weight}`}
            large
          />
          <span className="absolute right-[15px] bottom-[25px] rotate-[15deg] text-[16px] font-bold leading-[1.1] md:right-[30px] md:bottom-10 md:text-[20px]">
            GOOD
            <br />
            CHOICE ✳
          </span>
        </div>

        <div>
          <div className="mb-4 text-[8px] font-bold tracking-[1.5px] uppercase sm:text-[10px] sm:tracking-[2px]">
            {product.category} · {product.weight}
          </div>
          <h1 className="mb-5 text-[43px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[36px] lg:text-[55px]">
            {product.name}
          </h1>
          <span className="text-[24px]">{money(product.priceCents)}</span>
          <p className="my-5 text-[14px] leading-[1.9] text-muted md:text-[12px] lg:text-[15px]">
            {product.description}
          </p>

          <NoticeBanner>
            Sample product. Ingredients, allergens, and nutritional facts are not
            verified. This is a learning store, not food for sale.
          </NoticeBanner>

          <div className="my-6 flex flex-wrap items-center gap-5">
            <button
              type="button"
              disabled={!product.stock}
              onClick={handleAddToCart}
              className="inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:gap-8"
            >
              {product.stock ? 'Add to basket' : 'Sold out'}{' '}
              <span className="text-[21px] leading-[15px]">+</span>
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              className="border-0 bg-transparent text-[12px] text-brand-green"
            >
              {isSaved ? '♥ Saved' : '♡ Save for later'}
            </button>
          </div>

          <div className="border-t border-line text-[10px] md:text-[11px]">
            <p className="border-b border-line py-3 text-muted">
              <b className="inline-block min-w-[95px] text-ink">Delivery</b>{' '}
              Demo only. No physical shipment.
            </p>
            <p className="border-b border-line py-3 text-muted">
              <b className="inline-block min-w-[95px] text-ink">
                Free shipping
              </b>{' '}
              Sample threshold of $45.
            </p>
            <p className="border-b border-line py-3 text-muted">
              <b className="inline-block min-w-[95px] text-ink">In the bag</b>{' '}
              {product.weight} · {product.stock} sample packs available.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-9 flex items-start justify-between gap-3 md:items-end md:gap-6">
        <h2 className="text-[26px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[32px]">
          More little favorites.
        </h2>
        <Link
          href="/shop"
          className="border-b border-brand-green pb-[5px] whitespace-nowrap text-[12px]"
        >
          View all ↗
        </Link>
      </div>

      <ProductGrid products={relatedProducts} />
    </section>
  );
}
