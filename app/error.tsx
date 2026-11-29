'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-16 text-center md:px-[5%]">
      <h1 className="mb-5 text-[42px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[58px]">
        A little hiccup.
      </h1>
      <p className="mb-6 text-[15px] text-muted">
        We couldn&apos;t load this page. Your saved basket stays on this device.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-1 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover"
      >
        Try again
      </button>
    </section>
  );
}
