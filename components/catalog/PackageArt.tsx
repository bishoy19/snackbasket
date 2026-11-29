interface PackageArtProps {
  name: string;
  emoji: string;
  subtitle: string;
  large?: boolean;
}

export function PackageArt({
  name,
  emoji,
  subtitle,
  large = false,
}: PackageArtProps) {
  return (
    <span
      className={`flex flex-col items-center rounded-[5px_5px_15px_15px] border-t-[5px] border-b-[7px] border-double border-white/50 bg-[linear-gradient(100deg,rgba(255,255,255,0.33),rgba(255,255,255,0.63),rgba(255,255,255,0.27))] text-center shadow-[5px_9px_13px_rgba(49,67,38,0.13)] transition-transform duration-200 ${
        large
          ? 'h-[190px] w-[132px] scale-[1.3] -rotate-8 px-[9px] py-[10px] md:scale-[1.5] lg:scale-[1.8]'
          : 'h-[163px] w-[111px] -rotate-6 p-[7px] group-hover:translate-y-[-4px] group-hover:rotate-1 sm:h-[190px] sm:w-[132px] sm:px-[9px] sm:py-[10px]'
      }`}
    >
      <span className="text-[10px] font-extrabold tracking-[-0.5px] sm:text-[12px]">
        snackbasket
      </span>
      <span
        aria-hidden="true"
        className="my-[5px_0_0] block h-[64px] w-[73px] drop-shadow-[2px_3px_1px_rgba(0,0,0,0.07)] sm:h-[76px] sm:w-[85px]"
      >
        <img
          src={`/${emoji}.svg`}
          alt=""
          className="h-full w-full object-contain"
        />
      </span>
      <strong className="max-w-[100px] font-serif text-[16px] font-normal leading-[1.05] sm:text-[18px]">
        {name}
      </strong>
      <small className="mt-auto text-[3.5px] tracking-[1px] sm:text-[4px]">
        {subtitle}
      </small>
    </span>
  );
}
