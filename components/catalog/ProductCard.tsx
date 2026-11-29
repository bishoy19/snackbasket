'use client';

import Link from 'next/link';
import { PackageArt } from '@/components/catalog/PackageArt';
import { getSwatchBgClass, money } from '@/helpers/catalog/catalog.schema';
import { useStore } from '@/hooks/useStore';
import type { Product } from '@/types/domain';

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const isSaved = wishlist.includes(product.id);
  const bgClass = getSwatchBgClass(product.color);

  return (
    <article className="product-card">
      <div
        className={`group relative grid h-[218px] place-items-center overflow-hidden rounded-[6px] sm:h-[280px] lg:h-[230px] xl:h-[270px] ${bgClass}`}
      >
        <span className="absolute left-[7px] top-[9px] rounded-[3px] bg-white/60 px-[5px] py-[3px] text-[7px] sm:left-3 sm:top-[13px] sm:px-2 sm:py-1 sm:text-[9px]">
          {product.badge}
        </span>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={`${isSaved ? 'Remove' : 'Save'} ${product.name} ${
            isSaved ? 'from' : 'to'
          } wishlist`}
          className={`absolute right-1 top-1 z-[2] h-[33px] w-[30px] border-0 bg-transparent text-[23px] sm:right-[11px] sm:top-[10px] sm:text-[25px] ${
            isSaved ? 'text-[#ad4e3d]' : 'text-brand-green'
          }`}
        >
          {isSaved ? '♥' : '♡'}
        </button>

        <Link href={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
          <PackageArt
            name={product.name}
            emoji={product.emoji}
            subtitle={`GOODNESS INSIDE · ${product.weight}`}
          />
        </Link>
      </div>

      <div className="mt-3 mb-1.5 flex justify-between gap-1 text-[8px] text-muted sm:mt-4 sm:text-[9px]">
        <span>{product.category}</span>
        <span>{product.weight}</span>
      </div>

      <Link
        href={`/shop/${product.slug}`}
        className="block min-h-[34px] text-[12px] font-semibold leading-[1.4] sm:min-h-0 sm:text-[15px]"
      >
        {product.name}
      </Link>

      <div className="mt-1 flex items-center justify-between text-[12px] sm:mt-[7px] sm:text-[13px]">
        <span>{money(product.priceCents)}</span>
        <button
          type="button"
          aria-label={`Add ${product.name} to basket`}
          onClick={() => addToCart(product.id)}
          disabled={product.stock < 1}
          className="h-[26px] w-[26px] rounded-full border border-line bg-transparent text-[20px] leading-none text-brand-green transition-colors hover:bg-brand-green hover:text-white sm:h-[29px] sm:w-[29px]"
        >
          {product.stock > 0 ? '+' : 'Sold out'}
        </button>
      </div>
    </article>
  );
}
