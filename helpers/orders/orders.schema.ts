import { z } from 'zod';

export const addressSchema = z.object({
  name: z.string().trim().min(2).max(100),
  line1: z.string().trim().min(4).max(200),
  city: z.string().trim().min(2).max(100),
  postalCode: z.string().trim().min(2).max(20),
  country: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(30),
});

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().min(1).max(20),
      }),
    )
    .min(1)
    .max(50)
    .refine(
      (items) => new Set(items.map((item) => item.productId)).size === items.length,
      'Duplicate products are not allowed',
    ),
  address: addressSchema,
  idempotencyKey: z.uuid(),
});

export type AddressInput = z.infer<typeof addressSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export interface CheckoutFieldConfig {
  name: keyof AddressInput;
  label: string;
  type: 'text' | 'tel';
  minLength: number;
  maxLength: number;
  autoComplete: string;
  inputMode?: 'tel' | 'text';
}

export const CHECKOUT_FIELDS: readonly CheckoutFieldConfig[] = [
  {
    name: 'name',
    label: 'Full name',
    type: 'text',
    minLength: 2,
    maxLength: 100,
    autoComplete: 'name',
  },
  {
    name: 'phone',
    label: 'Phone',
    type: 'tel',
    minLength: 6,
    maxLength: 30,
    autoComplete: 'tel',
    inputMode: 'tel',
  },
  {
    name: 'line1',
    label: 'Street address',
    type: 'text',
    minLength: 4,
    maxLength: 200,
    autoComplete: 'address-line1',
  },
  {
    name: 'city',
    label: 'City',
    type: 'text',
    minLength: 2,
    maxLength: 100,
    autoComplete: 'address-level2',
  },
  {
    name: 'postalCode',
    label: 'Postal code',
    type: 'text',
    minLength: 2,
    maxLength: 20,
    autoComplete: 'postal-code',
  },
  {
    name: 'country',
    label: 'Country',
    type: 'text',
    minLength: 2,
    maxLength: 80,
    autoComplete: 'country-name',
  },
];
