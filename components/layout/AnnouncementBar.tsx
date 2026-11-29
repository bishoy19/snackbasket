export function AnnouncementBar() {
  return (
    <div className="bg-brand-green px-[5%] py-[7px] text-center text-[9px] tracking-[0.02em] text-[#fff8e5] sm:h-9 sm:text-left sm:text-[11px]">
      A little joy, delivered.{' '}
      <span className="ml-2.5 sm:ml-6">Free shipping on orders $45+</span>
      <span className="hidden float-right opacity-70 md:inline">
        Thoughtfully picked. Happily snacked.
      </span>
    </div>
  );
}
