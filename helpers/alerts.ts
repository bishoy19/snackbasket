export type AlertTone = 'info' | 'success' | 'warning' | 'error';

export type DialogFieldKind =
  | 'number'
  | 'text'
  | 'date'
  | 'select'
  | 'checkbox'
  | 'note';

export interface SelectChoice {
  value: string;
  label: string;
}

export type FormValues = Record<string, string | number | boolean | null>;

export interface DialogFieldBase {
  kind: DialogFieldKind;
  name?: string;
  label?: string;
}

export interface NumberDialogField extends DialogFieldBase {
  kind: 'number';
  name: string;
  label: string;
  min?: number;
  max?: number;
  defaultValue?: number;
  validate?: (value: number) => string | null;
}

export interface TextDialogField extends DialogFieldBase {
  kind: 'text' | 'date';
  name: string;
  label: string;
  required?: boolean;
  defaultValue?: string;
  validate?: (value: string) => string | null;
}

export interface SelectDialogField extends DialogFieldBase {
  kind: 'select';
  name: string;
  label: string;
  options: readonly SelectChoice[];
  defaultValue?: string;
  validate?: (value: string) => string | null;
}

export interface CheckboxDialogField extends DialogFieldBase {
  kind: 'checkbox';
  name: string;
  label: string;
  defaultValue?: boolean;
}

export interface NoteDialogField extends DialogFieldBase {
  kind: 'note';
  text: string;
}

export type DialogField =
  | NumberDialogField
  | TextDialogField
  | SelectDialogField
  | CheckboxDialogField
  | NoteDialogField;

export interface AlertOptions {
  title: string;
  message?: string;
  tone?: AlertTone;
  confirmText?: string;
}

export interface ConfirmOptions extends AlertOptions {
  cancelText?: string;
}

export interface FormDialogOptions<T extends Record<string, unknown>> {
  title: string;
  lead?: string;
  fields: readonly DialogField[];
  confirmText?: string;
  cancelText?: string;
  validate?: (values: T) => string | null;
}

export interface ActiveDialog {
  kind: 'alert' | 'confirm' | 'form';
  title: string;
  message?: string;
  tone: AlertTone;
  confirmText: string;
  cancelText: string;
  fields: readonly DialogField[];
  formValidate?: (values: Record<string, unknown>) => string | null;
  resolve: (result: unknown) => void;
}

export interface AlertStoreSnapshot {
  loadingMessage: string | null;
  dialog: ActiveDialog | null;
}

const LOADING_SHOW_DELAY_MS = 400;
const LOADING_MIN_HOLD_MS = 300;

let state: AlertStoreSnapshot = {
  loadingMessage: null,
  dialog: null,
};

const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeAlertStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getAlertSnapshot(): AlertStoreSnapshot {
  return state;
}

export function dismissActiveDialog(result: unknown): void {
  const current = state.dialog;
  if (!current) return;
  state = { ...state, dialog: null };
  emit();
  current.resolve(result);
}

/**
 * Wraps an async mutation behind a blocking loading overlay that only appears
 * if the task exceeds 400 ms and stays visible at least 300 ms once shown.
 */
export async function withLoading<T>(
  message: string,
  task: () => Promise<T>,
): Promise<T> {
  let shownAt: number | null = null;
  const delayTimer = setTimeout(() => {
    shownAt = Date.now();
    state = { ...state, loadingMessage: message };
    emit();
  }, LOADING_SHOW_DELAY_MS);

  try {
    return await task();
  } finally {
    clearTimeout(delayTimer);
    if (shownAt !== null) {
      const elapsed = Date.now() - shownAt;
      const remaining = LOADING_MIN_HOLD_MS - elapsed;
      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
      }
      state = { ...state, loadingMessage: null };
      emit();
    }
  }
}

export function showAlert(options: AlertOptions): Promise<void> {
  return new Promise((resolve) => {
    state = {
      ...state,
      dialog: {
        kind: 'alert',
        title: options.title,
        message: options.message,
        tone: options.tone ?? 'info',
        confirmText: options.confirmText ?? 'OK',
        cancelText: 'Cancel',
        fields: [],
        resolve: () => resolve(),
      },
    };
    emit();
  });
}

export function showConfirm(options: ConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    state = {
      ...state,
      dialog: {
        kind: 'confirm',
        title: options.title,
        message: options.message,
        tone: options.tone ?? 'warning',
        confirmText: options.confirmText ?? 'Confirm',
        cancelText: options.cancelText ?? 'Cancel',
        fields: [],
        resolve: (value) => resolve(Boolean(value)),
      },
    };
    emit();
  });
}

export function showFormDialog<T extends Record<string, unknown>>(
  options: FormDialogOptions<T>,
): Promise<T | null> {
  return new Promise((resolve) => {
    state = {
      ...state,
      dialog: {
        kind: 'form',
        title: options.title,
        message: options.lead,
        tone: 'info',
        confirmText: options.confirmText ?? 'Save',
        cancelText: options.cancelText ?? 'Cancel',
        fields: options.fields,
        formValidate: options.validate as
          | ((values: Record<string, unknown>) => string | null)
          | undefined,
        resolve: (value) => resolve((value as T | null) ?? null),
      },
    };
    emit();
  });
}
