import Link from 'next/link';

export function Footer() {
  return (
    <footer className="grid grid-cols-2 gap-[25px] px-[6%] pb-5 pt-[35px] md:grid-cols-[1.4fr_1fr_1fr] md:gap-[30px] lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] lg:gap-[45px] lg:px-[5%] lg:pt-[55px]">
      <div className="col-span-full lg:col-span-1">
        <Link
          href="/"
          className="inline-flex items-center gap-1 whitespace-nowrap font-display text-[24px] font-extrabold tracking-[-1.4px]"
        >
          ✳ snackbasket
        </Link>
        <p className="mt-2 text-[11px] leading-[1.9] text-muted lg:mt-[15px]">
          Little snacks. Big happy.
          <br />
          Something good for every kind of day.
        </p>
      </div>

      <div>
        <h3 className="mb-[15px] text-[12px] font-bold tracking-normal">
          Explore
        </h3>
        <Link
          href="/shop"
          className="my-2.5 block text-[11px] text-muted hover:text-ink"
        >
          All snacks
        </Link>
        <Link
          href="/wishlist"
          className="my-2.5 block text-[11px] text-muted hover:text-ink"
        >
          Your favorites
        </Link>
        <Link
          href="/blog"
          className="my-2.5 block text-[11px] text-muted hover:text-ink"
        >
          The snack journal
        </Link>
      </div>

      <div>
        <h3 className="mb-[15px] text-[12px] font-bold tracking-normal">
          A little help
        </h3>
        <Link
          href="/contact"
          className="my-2.5 block text-[11px] text-muted hover:text-ink"
        >
          Contact us
        </Link>
        <Link
          href="/shipping"
          className="my-2.5 block text-[11px] text-muted hover:text-ink"
        >
          Shipping &amp; returns
        </Link>
        <Link
          href="/privacy"
          className="my-2.5 block text-[11px] text-muted hover:text-ink"
        >
          Privacy
        </Link>
      </div>

      <div className="col-span-full lg:col-span-1">
        <h3 className="mb-[15px] text-[12px] font-bold tracking-normal">
          Made for learning.
        </h3>
        <p className="mt-1 text-[11px] leading-[1.9] text-muted lg:mt-[15px]">
          Independent tutorial-inspired project.
          <br />
          All products and prices are sample data.
          <br />
          No real orders or payments.
        </p>
      </div>

      <div className="col-span-full border-t border-line pt-5 text-[9px] leading-[2] text-muted">
        © 2026 SnackBasket learning project{' '}
        <span className="block sm:float-right sm:inline">
          Built with Next.js · Node.js · Sequelize · MySQL
        </span>
      </div>
    </footer>
  );
}
