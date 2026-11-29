'use client';

import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { withLoading } from '@/helpers/alerts';
import {
  calculateTotals,
  hydrateCartLines,
} from '@/helpers/catalog/catalog.schema';
import type { AddressInput } from '@/helpers/orders/orders.schema';
import { useStore } from '@/hooks/useStore';
import { useSubmitLock } from '@/hooks/useSubmitLock';
import { postOrder } from '@/services/orders/orders.api';

interface CompletedOrderSummary {
  id: string;
  totalCents: number;
  status: string;
}

function readAddressFromForm(form: HTMLFormElement): AddressInput {
  const data = new FormData(form);
  return {
    name: String(data.get('name') ?? ''),
    phone: String(data.get('phone') ?? ''),
    line1: String(data.get('line1') ?? ''),
    city: String(data.get('city') ?? ''),
    postalCode: String(data.get('postalCode') ?? ''),
    country: String(data.get('country') ?? ''),
  };
}

/** Coordinates checkout form state, idempotency key, and order submission. */
export function useCheckoutPage() {
  const { products, cart, mode, user, clearCart } = useStore();
  const { isLocked, exclusive } = useSubmitLock();

  const [error, setError] = useState('');
  const [completedOrder, setCompletedOrder] =
    useState<CompletedOrderSummary | null>(null);
  const [idempotencyKey, setIdempotencyKey] = useState('');

  useEffect(() => {
    setIdempotencyKey(crypto.randomUUID());
  }, []);

  const totals = useMemo(
    () => calculateTotals(hydrateCartLines(cart, products)),
    [cart, products],
  );

  const handleSubmit = exclusive(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!idempotencyKey) return;
      setError('');

      const address = readAddressFromForm(event.currentTarget);
      try {
        const result = await withLoading('Saving demo order…', () =>
          postOrder({
            items: [...cart],
            address,
            idempotencyKey,
          }),
        );
        setCompletedOrder(result.order);
        clearCart();
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.',
        );
      }
    },
  );

  return {
    mode,
    user,
    cartLength: cart.length,
    totals,
    error,
    busy: isLocked,
    completedOrder,
    idempotencyKey,
    handleSubmit,
  };
}
