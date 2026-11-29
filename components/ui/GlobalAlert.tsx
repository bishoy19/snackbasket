'use client';

import { type FormEvent, useState } from 'react';
import type { ActiveDialog } from '@/helpers/alerts';
import { useGlobalAlert } from '@/hooks/useGlobalAlert';

function FormDialogBody({
  dialog,
  onSubmitValues,
  onCancel,
}: {
  dialog: ActiveDialog;
  onSubmitValues: (values: Record<string, unknown>) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values: Record<string, unknown> = {};

    for (const field of dialog.fields) {
      if (field.kind === 'note' || !field.name) continue;
      const raw = formData.get(field.name);
      if (field.kind === 'number') {
        const parsed = Number(raw);
        if (field.validate) {
          const msg = field.validate(parsed);
          if (msg) {
            setError(msg);
            return;
          }
        }
        values[field.name] = parsed;
      } else if (field.kind === 'checkbox') {
        values[field.name] = raw === 'on';
      } else {
        const text = String(raw ?? '').trim();
        if (field.validate) {
          const msg = field.validate(text);
          if (msg) {
            setError(msg);
            return;
          }
        }
        values[field.name] = text;
      }
    }

    if (dialog.formValidate) {
      const formMsg = dialog.formValidate(values);
      if (formMsg) {
        setError(formMsg);
        return;
      }
    }

    onSubmitValues(values);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      {dialog.fields.map((field, index) => {
        if (field.kind === 'note') {
          return (
            <p key={`note-${index}`} className="text-xs text-muted">
              {field.text}
            </p>
          );
        }

        const fieldId = `global-dialog-${field.name}`;
        if (field.kind === 'checkbox') {
          return (
            <label
              key={field.name}
              htmlFor={fieldId}
              className="flex items-center gap-2 text-xs font-medium text-ink"
            >
              <input
                id={fieldId}
                name={field.name}
                type="checkbox"
                defaultChecked={field.defaultValue}
                className="h-4 w-4 accent-brand-green"
              />
              <span>{field.label}</span>
            </label>
          );
        }

        return (
          <div key={field.name} className="flex flex-col gap-1.5">
            <label htmlFor={fieldId} className="text-xs font-medium text-ink">
              {field.label}
            </label>
            {field.kind === 'select' ? (
              <select
                id={fieldId}
                name={field.name}
                defaultValue={field.defaultValue}
                className="rounded border border-line bg-cream px-3 py-2 text-xs text-ink"
              >
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={fieldId}
                name={field.name}
                type={field.kind}
                min={field.kind === 'number' ? field.min : undefined}
                max={field.kind === 'number' ? field.max : undefined}
                required={field.kind !== 'number' ? field.required : true}
                defaultValue={field.defaultValue}
                className="rounded border border-line bg-cream px-3 py-2 text-xs text-ink"
              />
            )}
          </div>
        );
      })}
      {error && (
        <p
          role="alert"
          className="rounded border border-[#e6b8a9] bg-[#fbe8e3] p-2.5 text-xs text-[#8c3323]"
        >
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-line bg-cream px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-soft"
        >
          {dialog.cancelText}
        </button>
        <button
          type="submit"
          className="rounded border border-brand-green bg-brand-green px-4 py-2 text-xs font-semibold text-[#fffbee] hover:bg-brand-green-hover"
        >
          {dialog.confirmText}
        </button>
      </div>
    </form>
  );
}

/** Centralized loading overlay and declarative dialog renderer (`helpers/alerts.ts`). */
export function GlobalAlert() {
  const { loadingMessage, dialog, dismissDialog } = useGlobalAlert();

  return (
    <>
      {loadingMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 backdrop-blur-[1px]"
        >
          <div className="flex items-center gap-3 rounded-md border border-line bg-white px-5 py-4 text-xs font-semibold text-ink shadow-lg">
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-brand-green border-t-transparent"
            />
            <span>{loadingMessage}</span>
          </div>
        </div>
      )}

      {dialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-alert-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
        >
          <div className="w-full max-w-md rounded-md border border-line bg-white p-6 shadow-xl">
            <h2
              id="global-alert-title"
              className="text-xl font-semibold tracking-tight text-ink"
            >
              {dialog.title}
            </h2>
            {dialog.message && (
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {dialog.message}
              </p>
            )}
            {dialog.kind === 'form' ? (
              <FormDialogBody
                dialog={dialog}
                onSubmitValues={(values) => dismissDialog(values)}
                onCancel={() => dismissDialog(null)}
              />
            ) : (
              <div className="mt-5 flex justify-end gap-2">
                {dialog.kind === 'confirm' && (
                  <button
                    type="button"
                    onClick={() => dismissDialog(false)}
                    className="rounded border border-line bg-cream px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-soft"
                  >
                    {dialog.cancelText}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => dismissDialog(true)}
                  className="rounded border border-brand-green bg-brand-green px-4 py-2 text-xs font-semibold text-[#fffbee] hover:bg-brand-green-hover"
                >
                  {dialog.confirmText}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
