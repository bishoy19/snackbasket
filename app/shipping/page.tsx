import type { Metadata } from 'next';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { PageIntro } from '@/components/ui/PageIntro';

export const metadata: Metadata = {
  title: 'Shipping & returns',
};

export default function ShippingPage() {
  return (
    <section className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="THE SMALL PRINT, SIMPLIFIED"
        title="Shipping & returns."
      />

      <NoticeBanner>
        Demo policies only. No goods are sold or shipped by this learning
        project.
      </NoticeBanner>

      <h2 className="mt-9 mb-4 text-[30px] font-medium tracking-[-0.05em]">
        How the sample total works
      </h2>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        The demo uses USD prices and a $4.99 flat shipping amount. At a
        merchandise subtotal of $45 or more, sample shipping is free. No tax is
        calculated. All totals are recalculated on the server at checkout.
      </p>

      <h2 className="mt-9 mb-4 text-[30px] font-medium tracking-[-0.05em]">
        No real payments
      </h2>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        The checkout records a demonstration order only. It does not collect
        card information, capture money, or trigger fulfillment.
      </p>

      <h2 className="mt-9 mb-4 text-[30px] font-medium tracking-[-0.05em]">
        Returns
      </h2>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        There is nothing to return in this demo. Before using this code for real
        commerce, replace these sample policies with lawful merchant policies,
        verified delivery rules, tax calculations, and a proper payment provider
        integration.
      </p>
    </section>
  );
}
