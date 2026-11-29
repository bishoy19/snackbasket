import type { Metadata } from 'next';
import { PageIntro } from '@/components/ui/PageIntro';

export const metadata: Metadata = {
  title: 'Privacy',
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <PageIntro eyebrow="YOUR INFORMATION" title="Demo privacy notice." />

      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        This project stores your basket and wishlist in your browser&apos;s
        localStorage. You can remove them by clearing the site&apos;s storage.
      </p>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        If a database is connected, account names, email addresses, password
        hashes, demo order details, and contact messages are stored in that
        database. Passwords are hashed with bcrypt. An HTTP-only session cookie
        is used for sign-in.
      </p>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        There are no analytics, advertising trackers, payment forms, or
        newsletter subscriptions. Use fictional personal details and a test-only
        password. The project owner controls the database and can remove test
        records.
      </p>
      <p className="my-6 text-[15px] leading-[1.9] text-muted">
        This is an educational notice, not a production privacy policy or legal
        advice. Before a real launch, define retention and deletion processes,
        operational security, consent, and applicable legal requirements.
      </p>
    </section>
  );
}
