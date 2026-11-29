import type { FormEvent } from 'react';
import { money } from '@/helpers/catalog/catalog.schema';
import { CHECKOUT_FIELDS } from '@/helpers/orders/orders.schema';
import type { OrderTotals } from '@/types/domain';

interface CheckoutFormProps {
  totals: OrderTotals;
  error: string;
  busy: boolean;
  readyToSubmit: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CheckoutForm({
  totals,
  error,
  busy,
  readyToSubmit,
  onSubmit,
}: CheckoutFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mt-[25px] rounded-[6px] border border-line bg-white px-[18px] py-[23px] sm:p-[25px] lg:p-[35px]"
    >
      <h2 className="mb-[25px] text-[28px] font-medium tracking-[-0.05em]">
        Sample delivery details
      </h2>

      <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
        {CHECKOUT_FIELDS.map((field) => {
          const inputId = `checkout-${field.name}`;
          return (
            <div key={field.name} className="mb-5 flex flex-col gap-[7px]">
              <label htmlFor={inputId} className="text-[12px]">
                {field.label}
              </label>
              <input
                id={inputId}
                name={field.name}
                type={field.type}
                minLength={field.minLength}
                maxLength={field.maxLength}
                inputMode={field.inputMode}
                required
                autoComplete={field.autoComplete}
                className="w-full rounded-[4px] border border-line bg-cream p-3 text-[16px] text-ink sm:text-[14px]"
              />
            </div>
          );
        })}
      </div>

      <div className="summary-total my-5 flex justify-between gap-[15px] border-t border-line pt-[18px] text-[15px] text-ink">
        <span>Sample total (USD)</span>
        <b>{money(totals.totalCents)}</b>
      </div>

      <p className="text-[11px] text-muted">
        Shipping {money(totals.shippingCents)}. No tax calculated. Prices and
        stock are rechecked on the server.
      </p>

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
        disabled={busy || !readyToSubmit}
        className="mt-4 flex min-h-[49px] w-full items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[11px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:text-[12px]"
      >
        {busy ? 'Saving demo order…' : 'Place demo order (no payment)'}{' '}
        <span className="text-[21px] leading-[15px]">↗</span>
      </button>
    </form>
  );
}
