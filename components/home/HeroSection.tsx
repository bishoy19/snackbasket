import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-[1440px] grid-cols-1 overflow-hidden px-[6%] pt-9 pb-0 md:min-h-[500px] md:grid-cols-2 md:px-[5%] md:pt-10 md:pb-[60px] lg:min-h-[540px] lg:grid-cols-[1fr_1.1fr] lg:pt-[55px] xl:min-h-[595px] xl:pt-[74px]">
      <div className="relative z-[2] max-w-[350px] md:max-w-none">
        <div className="mb-3 flex items-center gap-2 text-[8px] font-bold tracking-[1.3px] uppercase lg:mb-[19px] lg:text-[10px] lg:tracking-[2px]">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /> SMALL
          BITES. FEEL-GOOD MOMENTS.
        </div>

        <h1 className="mb-6 text-[52px] font-medium leading-[1.05] tracking-[-0.05em] sm:text-[60px] md:text-[52px] lg:text-[65px] xl:text-[81px]">
          A little good
          <br />
          in{' '}
          <em className="font-serif font-normal tracking-[-4px] text-[#6e7e4c]">
            every bite.
          </em>
        </h1>

        <p className="mb-7 text-[13px] leading-[1.8] text-muted md:text-[12px] lg:text-[14px]">
          Real ingredients. Ridiculously good snacks.
          <br />
          Meet your new everyday favorites, made for
          <br className="hidden md:inline" /> wherever life takes you.
        </p>

        <Link
          href="/shop"
          className="inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[18px] py-[14px] text-[11px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover md:px-4 md:py-[13px] lg:gap-8 lg:px-[23px] lg:py-[15px] lg:text-[12px]"
        >
          Explore the good stuff{' '}
          <span className="text-[21px] leading-[15px]">↗</span>
        </Link>

        <div className="mt-5 flex items-center gap-3 md:mt-6 lg:mt-[35px]">
          <div className="flex pl-[5px]">
            <span className="-ml-[5px] grid h-[31px] w-[31px] place-items-center rounded-full border-2 border-cream bg-[#d9bba6] text-[20px]">
              ☺
            </span>
            <span className="-ml-[5px] grid h-[31px] w-[31px] place-items-center rounded-full border-2 border-cream bg-[#a7b393] text-[20px]">
              ☻
            </span>
            <span className="-ml-[5px] grid h-[31px] w-[31px] place-items-center rounded-full border-2 border-cream bg-[#e4d091] text-[20px]">
              ☺
            </span>
          </div>
          <div>
            <b className="block text-[10px] tracking-[2px] text-[#b36e35]">
              ★★★★★
            </b>
            <small className="text-[9px] text-muted lg:text-[10px]">
              Your next happy little habit.
            </small>
          </div>
        </div>
      </div>

      <div
        aria-label="Illustration of pistachio, mango, and chocolate snack packages"
        className="relative isolate mx-auto mt-3 -mb-[50px] min-h-[340px] w-[440px] origin-top-left scale-[0.65] sm:min-h-[400px] sm:scale-[0.78] md:mx-0 md:mt-5 md:-mr-[130px] md:mb-0 md:w-[450px] md:scale-[0.68] lg:-mx-[25px] lg:mt-0 lg:min-h-[460px] lg:w-auto lg:origin-top lg:scale-[0.85] xl:mx-0 xl:scale-100"
      >
        <div className="absolute left-1/2 top-0 -z-[1] h-[430px] w-[430px] -translate-x-1/2 rounded-full bg-[#edeee0]" />
        <div className="absolute left-1/2 top-[49px] -z-[1] h-[330px] w-[330px] -translate-x-1/2 rounded-full bg-[#e3e7d1]" />

        <span className="absolute left-0 top-[6px] text-[47px] text-[#7e8b5e]">
          ✳
        </span>
        <span className="absolute right-[2%] top-[340px] text-[31px] text-[#b27c47]">
          ✦
        </span>
        <span className="absolute left-[1%] top-[340px] -rotate-[25deg]">
          <img src="/nuts.svg" alt="" className="h-[65px] w-[65px]" />
        </span>
        <span className="absolute right-[2%] top-[210px] rotate-[20deg]">
          <img src="/mango.svg" alt="" className="h-[65px] w-[65px]" />
        </span>

        <div className="absolute left-[11%] top-[43px] z-[2] h-[326px] w-[205px] -rotate-[12deg] overflow-hidden rounded-[8px_8px_25px_25px] border-t-[8px] border-b-[10px] border-double border-white/40 bg-[linear-gradient(90deg,#9cae6d,#bbc991_15%,#d5dda8_55%,#a9bd7d)] px-[10px] pt-5 text-center text-[#263f2c] shadow-[9px_18px_28px_rgba(38,60,43,0.16)]">
          <span className="text-[17px] font-extrabold tracking-[-0.8px]">
            snackbasket
          </span>
          <small className="mt-3.5 mb-2.5 block text-[6px] tracking-[1.6px]">
            A LITTLE EVERYDAY GOOD
          </small>
          <strong className="block font-serif text-[26px] font-normal leading-[1.1]">
            Roasted
            <br />
            Pistachios
          </strong>
          <div className="mt-1.5 flex justify-center drop-shadow-[3px_7px_2px_rgba(0,0,0,0.13)]">
            <img src="/nuts.svg" alt="" className="h-[100px] w-[130px]" />
          </div>
          <footer className="mt-2.5 text-[6px] leading-[1.8] tracking-[1px]">
            SIMPLY GOOD. NATURALLY NUTTY.
            <br />
            200g of happy
          </footer>
        </div>

        <div className="absolute left-[47%] top-[88px] h-[326px] w-[205px] rotate-[11deg] overflow-hidden rounded-[8px_8px_25px_25px] border-t-[8px] border-b-[10px] border-double border-white/40 bg-[linear-gradient(90deg,#d99240,#f5bf6c_15%,#f4cf8c_55%,#dca052)] px-[10px] pt-5 text-center text-[#62371d] shadow-[9px_18px_28px_rgba(38,60,43,0.16)]">
          <span className="text-[17px] font-extrabold tracking-[-0.8px]">
            snackbasket
          </span>
          <small className="mt-3.5 mb-2.5 block text-[6px] tracking-[1.6px]">
            SUNSHINE, TO GO
          </small>
          <strong className="block font-serif text-[26px] font-normal leading-[1.1]">
            Mango
            <br />
            Sunshine
          </strong>
          <div className="mt-1.5 flex justify-center drop-shadow-[3px_7px_2px_rgba(0,0,0,0.13)]">
            <img src="/mango.svg" alt="" className="h-[100px] w-[130px]" />
          </div>
          <footer className="mt-2.5 text-[6px] leading-[1.8] tracking-[1px]">
            FRUITY. CHEWY. LOVELY.
            <br />
            150g of happy
          </footer>
        </div>

        <div className="absolute right-[7%] top-[15px] grid h-[99px] w-[99px] rotate-[12deg] content-center rounded-full border border-dashed border-white/50 bg-[#ec7645] text-center text-[16px] font-bold leading-[1.05] text-[#fff5df] shadow-[0_0_0_5px_#ec7645]">
          REAL
          <br />
          GOOD
          <br />
          <span className="mt-1 text-[10px]">SNACKS ✳</span>
        </div>

        <div className="absolute -bottom-2 left-[41%] -rotate-[8deg] font-serif text-[17px] italic leading-[1.3] text-[#6a7359]">
          Your snack break,
          <br />
          upgraded. ⤴
        </div>
      </div>
    </section>
  );
}
