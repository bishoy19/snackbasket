import Link from 'next/link';

export function StoryBanner() {
  return (
    <section className="mx-[6%] my-0 grid grid-cols-1 items-center gap-3 rounded-[8px] bg-surface-sage p-[23px] md:mx-[5%] md:mt-2.5 md:grid-cols-2 md:gap-[25px] md:px-[5%] md:py-[30px] lg:gap-[30px] lg:px-[6%] lg:py-[50px] xl:mx-auto xl:max-w-[1296px] xl:gap-[70px]">
      <div className="relative order-2 py-[15px] text-center md:order-none md:py-10">
        <div className="mx-auto flex max-w-[230px] -rotate-12 flex-wrap items-center justify-center rounded-[50%_50%_45%_45%] border-[8px] border-[#e6d0aa] bg-[#d6bc8c] px-[5px] py-5 shadow-[5px_14px_2px_rgba(84,115,74,0.07)] md:max-w-[300px] md:border-[12px] md:px-5 md:py-[15px]">
          <img src="/nuts.svg" alt="" className="h-20 w-[85px]" />
          <img src="/mango.svg" alt="" className="h-20 w-[85px]" />
          <img src="/chocolate.svg" alt="" className="h-20 w-[85px]" />
        </div>
        <span className="absolute bottom-2.5 left-[3%] -rotate-12 text-[9px] font-extrabold leading-[1.1] lg:text-[12px]">
          GOOD FOOD.
          <br />
          GOOD MOOD.
        </span>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-[8px] font-bold tracking-[1.5px] uppercase sm:text-[10px] sm:tracking-[2px]">
          NOTHING COMPLICATED. JUST GOOD.
        </div>
        <h2 className="mb-5 text-[35px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[30px] lg:text-[36px] xl:text-[44px]">
          For the in-between
          <br />
          moments that matter.
        </h2>
        <p className="mb-6 max-w-[410px] text-[12px] leading-[1.9] text-muted md:text-[11px] lg:text-[13px]">
          The desk-side pick-me-up. The long way home. The catch-up that turns
          into an afternoon. We believe the little things deserve something
          lovely.
        </p>
        <Link
          href="/about"
          className="border-b border-brand-green pb-[5px] whitespace-nowrap text-[12px]"
        >
          A little about us ↗
        </Link>
      </div>
    </section>
  );
}
