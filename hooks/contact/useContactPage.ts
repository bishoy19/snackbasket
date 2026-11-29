'use client';

import { type FormEvent, useState } from 'react';
import { withLoading } from '@/helpers/alerts';
import { useStore } from '@/hooks/useStore';
import { useSubmitLock } from '@/hooks/useSubmitLock';
import { postContactMessage } from '@/services/contact/contact.api';

/** Manages demo contact form submission and feedback state. */
export function useContactPage() {
  const { mode } = useStore();
  const { isLocked, exclusive } = useSubmitLock();

  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = exclusive(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const form = event.currentTarget;
      setError('');
      setSuccessMessage('');

      const formData = new FormData(form);
      const name = String(formData.get('name') ?? '');
      const email = String(formData.get('email') ?? '');
      const message = String(formData.get('message') ?? '');

      try {
        const result = await withLoading('Saving demo message…', () =>
          postContactMessage({ name, email, message }),
        );
        setSuccessMessage(result.message);
        form.reset();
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
    successMessage,
    error,
    busy: isLocked,
    handleSubmit,
  };
}
