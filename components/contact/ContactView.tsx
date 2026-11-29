'use client';

import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { PageIntro } from '@/components/ui/PageIntro';
import { useContactPage } from '@/hooks/contact/useContactPage';

export function ContactView() {
  const { mode, successMessage, error, busy, handleSubmit } = useContactPage();

  return (
    <section className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="SAY HELLO"
        title="Good conversations start here."
        description="A question, a thought, or just a little hello."
      />

      <NoticeBanner>
        Demo contact form. Messages are stored in the project database, not
        emailed to a real company. Please use fictional details.
      </NoticeBanner>

      <form
        onSubmit={handleSubmit}
        className="mt-[25px] rounded-[6px] border border-line bg-white px-[18px] py-[23px] sm:p-[25px] lg:p-[35px]"
      >
        <div className="mb-5 flex flex-col gap-[7px]">
          <label htmlFor="contact-name" className="text-[12px]">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
          />
        </div>

        <div className="mb-5 flex flex-col gap-[7px]">
          <label htmlFor="contact-email" className="text-[12px]">
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
          />
        </div>

        <div className="mb-5 flex flex-col gap-[7px]">
          <label htmlFor="contact-message" className="text-[12px]">
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
          />
        </div>

        {successMessage && (
          <p
            role="status"
            className="my-4 bg-[#e3eddb] p-[15px] text-[12px] text-brand-green"
          >
            {successMessage}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="my-4 rounded-[4px] border border-[#e6b8a9] bg-[#fbe8e3] p-[13px] text-[12px] text-[#8c3323]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy || mode !== 'database'}
          className="mt-4 flex min-h-[49px] w-full items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[11px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:text-[12px]"
        >
          {busy ? 'Saving…' : 'Save demo message ↗'}
        </button>

        {mode !== 'database' && (
          <small className="mt-2 block text-[10px] text-muted">
            Connect MySQL/TiDB to enable this form.
          </small>
        )}
      </form>
    </section>
  );
}
