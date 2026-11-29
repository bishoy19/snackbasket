import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-16 text-center md:px-[5%]">
      <div className="mb-3 flex justify-center text-[8px] font-bold tracking-[1.5px] uppercase sm:text-[10px] sm:tracking-[2px]">
        A LITTLE OFF THE BEATEN PATH
      </div>
      <h1 className="mb-5 text-[42px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[58px]">
        Nothing here
        <br />
        but crumbs.
      </h1>
      <p className="mb-6 text-[15px] text-muted">
        That page isn&apos;t in our basket.
      </p>
      <Link
        href="/shop"
        className="mt-1 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:gap-8"
      >
        Back to the good stuff ↗
      </Link>
    </section>
  );
}
