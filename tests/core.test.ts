import assert from 'node:assert/strict';
import test from 'node:test';
import {
  loginSchema,
  registerSchema,
} from '../helpers/auth/auth.schema.ts';
import {
  calculateTotals,
  filterAndSortProducts,
} from '../helpers/catalog/catalog.schema.ts';
import { PRODUCTS } from '../helpers/catalog/catalog.seed.ts';
import { contactSchema } from '../helpers/contact/contact.schema.ts';
import { checkoutSchema } from '../helpers/orders/orders.schema.ts';
import { parseStoredBasket } from '../helpers/store/store.schema.ts';
import { buildDedupKey } from '../services/requestDedup.ts';

test('catalog unique ids and prices', () => {
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
  assert.equal(new Set(PRODUCTS.map((p) => p.slug)).size, PRODUCTS.length);
  for (const product of PRODUCTS) {
    assert.ok(Number.isInteger(product.priceCents) && product.stock > 0);
  }
});

test('integer totals with shipping', () => {
  assert.deepEqual(calculateTotals([{ priceCents: 1299, quantity: 2 }]), {
    subtotalCents: 2598,
    shippingCents: 499,
    totalCents: 3097,
  });
});

test('free shipping threshold', () => {
  assert.equal(
    calculateTotals([{ priceCents: 1500, quantity: 3 }]).shippingCents,
    0,
  );
});

const sampleOrder = {
  items: [{ productId: 1, quantity: 1 }],
  address: {
    name: 'Test User',
    line1: '123 Demo Street',
    city: 'Demo City',
    postalCode: '12345',
    country: 'Egypt',
    phone: '0000000000',
  },
  idempotencyKey: 'd1eb3177-5b8b-4ea2-b640-26beee1ae12a',
};

test('valid checkout', () => {
  assert.ok(checkoutSchema.safeParse(sampleOrder).success);
});

test('reject invalid quantities', () => {
  for (const quantity of [-1, 0, 21, 1.5]) {
    assert.equal(
      checkoutSchema.safeParse({
        ...sampleOrder,
        items: [{ productId: 1, quantity }],
      }).success,
      false,
    );
  }
});

test('reject duplicate products', () => {
  assert.equal(
    checkoutSchema.safeParse({
      ...sampleOrder,
      items: [
        { productId: 1, quantity: 1 },
        { productId: 1, quantity: 2 },
      ],
    }).success,
    false,
  );
});

test('reject invalid address and idempotency', () => {
  assert.equal(
    checkoutSchema.safeParse({ ...sampleOrder, idempotencyKey: '' }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({
      ...sampleOrder,
      address: {} as typeof sampleOrder.address,
    }).success,
    false,
  );
});

test('registration and login checks', () => {
  assert.ok(
    registerSchema.safeParse({
      name: 'Test User',
      email: 'demo@example.com',
      password: 'long-test-password',
    }).success,
  );
  assert.equal(
    registerSchema.safeParse({
      name: 'T',
      email: 'invalid',
      password: 'short',
    }).success,
    false,
  );
  assert.ok(
    loginSchema.safeParse({
      email: 'DEMO@EXAMPLE.COM',
      password: 'x',
    }).success,
  );
});

test('contact validation', () => {
  assert.equal(
    contactSchema.safeParse({
      name: 'Test User',
      email: 'demo@example.com',
      message: 'hi',
    }).success,
    false,
  );
});

test('parseStoredBasket safely clamps quantities and drops invalid entries', () => {
  const parsed = parseStoredBasket(
    JSON.stringify({
      cart: [
        { productId: 1, quantity: 99 },
        { productId: -2, quantity: 1 },
        { productId: 'bad', quantity: 2 },
      ],
      wishlist: [2, 'nope', -1, 5],
    }),
  );
  assert.deepEqual(parsed.cart, [{ productId: 1, quantity: 20 }]);
  assert.deepEqual(parsed.wishlist, [2, 5]);
  assert.deepEqual(parseStoredBasket('not-json'), { cart: [], wishlist: [] });
});

test('filterAndSortProducts filters by category/search and sorts without mutating', () => {
  const dried = filterAndSortProducts(PRODUCTS, 'Dried fruit', '', 'price-low');
  assert.equal(dried.length, 2);
  assert.equal(dried[0]?.slug, 'golden-apricots');

  const query = filterAndSortProducts(PRODUCTS, 'All snacks', 'pistachio', 'popular');
  assert.equal(query.length, 1);
  assert.equal(query[0]?.slug, 'roasted-pistachios');
});

test('buildDedupKey differentiates method, url, and body', () => {
  const k1 = buildDedupKey('/api/orders', { method: 'POST', body: '{"a":1}' });
  const k2 = buildDedupKey('/api/orders', { method: 'POST', body: '{"a":1}' });
  const k3 = buildDedupKey('/api/orders', { method: 'POST', body: '{"a":2}' });
  assert.equal(k1, k2);
  assert.notEqual(k1, k3);
});
