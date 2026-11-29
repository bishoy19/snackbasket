'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/hooks/useStore';

export function Header() {
  const { cartCount, wishlist } = useStore();
  const path = usePathname();

  return (
    <header className="border-b border-line bg-cream">
      <div className="mx-auto flex h-[90px] max-w-[1440px] flex-wrap content-center items-center justify-between gap-0 px-[5%] py-2.5 md:h-[95px] md:flex-nowrap md:gap-[25px] md:py-0">
        <Link
          href="/"
          className="inline-flex items-center gap-1 whitespace-nowrap font-display text-[20px] font-extrabold tracking-[-1.4px] sm:text-[23px] lg:text-[26px]"
        >
          <span className="text-[28px] leading-none sm:text-[33px] lg:text-[42px]">
            ✳
          </span>{' '}
          snack<span className="font-normal">basket</span>
          <i className="mt-[3px] self-start text-[10px] not-italic tracking-normal lg:mt-[9px]">
            ®
          </i>
        </Link>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full justify-center gap-[18px] text-[10px] sm:gap-[22px] md:order-none md:w-auto md:gap-[15px] md:text-[11px] lg:gap-[28px] lg:text-[13px]"
        >
          <Link
            href="/shop"
            className={`pt-1.5 md:py-3 hover:text-brand-orange ${
              path === '/shop' ? 'text-brand-orange' : ''
            }`}
          >
            Shop snacks
          </Link>
          <Link
            href="/shop?sort=popular"
            className="pt-1.5 hover:text-brand-orange md:py-3"
          >
            Bestsellers <small>↗</small>
          </Link>
          <Link
            href="/about"
            className={`pt-1.5 hover:text-brand-orange md:py-3 ${
              path === '/about' ? 'text-brand-orange' : ''
            }`}
          >
            Our story
          </Link>
          <Link
            href="/blog"
            className={`pt-1.5 hover:text-brand-orange md:py-3 ${
              path?.startsWith('/blog') ? 'text-brand-orange' : ''
            }`}
          >
            The snack journal
          </Link>
        </nav>

        <div className="flex items-center gap-[11px] md:gap-3 lg:gap-[17px]">
          <Link
            href="/shop"
            aria-label="Search snacks"
            className="hidden text-[22px] leading-none md:inline-block lg:text-[24px]"
          >
            ⌕
          </Link>
          <Link
            href="/account"
            aria-label="Your account"
            className="text-[22px] leading-none lg:text-[24px]"
          >
            ♙
          </Link>
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlist.length} saved`}
            className="text-[22px] leading-none lg:text-[24px]"
          >
            ♡
          </Link>
          <Link
            href="/cart"
            aria-label={`Basket, ${cartCount} items`}
            className="ml-0.5 flex items-center gap-[7px] text-[10px] md:gap-2.5 md:text-[12px]"
          >
            Basket{' '}
            <b className="grid h-5 w-5 place-items-center rounded-full bg-brand-green text-white md:h-6 md:w-6">
              {cartCount}
            </b>
          </Link>
        </div>
      </div>
    </header>
  );
}
