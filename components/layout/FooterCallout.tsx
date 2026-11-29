import Link from 'next/link';

export function FooterCallout() {
  return (
    <section className="mt-5 bg-brand-green px-5 py-10 text-center text-[#fcf8e8] md:py-[55px]">
      <span className="text-[9px] tracking-[2px]">
        GOOD SNACKS. GOOD COMPANY.
      </span>
      <h2 className="mx-auto my-3 max-w-[310px] text-[33px] font-medium leading-[1.12] tracking-[-0.05em] sm:max-w-none md:text-[43px]">
        Make room for a little happy.
      </h2>
      <Link
        href="/shop"
        className="mt-3 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-[#faf5e4] bg-[#faf5e4] px-[23px] py-[15px] text-[12px] font-semibold text-brand-green sm:gap-8"
      >
        Find your favorites <span className="text-[21px] leading-[15px]">↗</span>
      </Link>
    </section>
  );
}
