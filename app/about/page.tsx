import type { Metadata } from 'next';
import Link from 'next/link';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { PageIntro } from '@/components/ui/PageIntro';

export const metadata: Metadata = {
  title: 'Our story',
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="LITTLE SNACKS. BIG HAPPY."
        title="Good starts with the little things."
        description="A pause. A picnic. Something lovely to share."
      />

      <div className="flex items-center justify-center gap-[5px] rounded-[8px] bg-[#e3e9d6] px-2.5 py-10 text-[39px] sm:gap-[30px] sm:px-5 sm:py-[55px] sm:text-[65px]">
        <img
          src="/nuts.svg"
          alt=""
          className="h-[60px] w-[60px] sm:h-[110px] sm:w-[110px]"
        />
        <span className="-rotate-[7deg] font-serif text-[28px] italic leading-[1.2] sm:text-[35px]">
          Made for
          <br />
          the everyday.
        </span>
        <img
          src="/mango.svg"
          alt=""
          className="h-[60px] w-[60px] sm:h-[110px] sm:w-[110px]"
        />
      </div>

      <h2 className="mt-9 mb-4 text-[30px] font-medium tracking-[-0.05em]">
        A store built to learn.
      </h2>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        This SnackBasket project is an independent educational implementation
        inspired by a Next.js e-commerce tutorial from uicode. It is not
        affiliated with the original creator and does not contain the
        creator&apos;s paid template or original source assets.
      </p>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        The visual identity, sample products, package illustrations, editorial
        copy, and backend were created independently for this project. Browse,
        save favorites, and build a basket. With MySQL or TiDB configured, you
        can test accounts and demo orders.
      </p>

      <NoticeBanner>
        This is not an operating food business. Product claims, prices,
        shipping, and stock are illustrative. No payments are collected and no
        goods are shipped.
      </NoticeBanner>

      <Link
        href="/shop"
        className="mt-5 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:gap-8"
      >
        A little browsing? ↗
      </Link>
    </section>
  );
}
