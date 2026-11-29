import type {
  CartItem,
  CartLine,
  OrderTotals,
  Product,
  SortOption,
} from '@/types/domain';

export const FREE_SHIPPING_THRESHOLD_CENTS = 4500;
export const FLAT_SHIPPING_CENTS = 499;
export const MAX_ITEM_QUANTITY = 20;

const USD_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const SWATCH_BG_CLASSES: Record<string, string> = {
  '#e5ebce': 'bg-[#e5ebce]',
  '#ffe6af': 'bg-[#ffe6af]',
  '#ecd9d2': 'bg-[#ecd9d2]',
  '#eedbdc': 'bg-[#eedbdc]',
  '#ece6d8': 'bg-[#ece6d8]',
  '#f8dec1': 'bg-[#f8dec1]',
  '#eadfc8': 'bg-[#eadfc8]',
  '#e3d4b9': 'bg-[#e3d4b9]',
  '#e8e9d8': 'bg-[#e8e9d8]',
  '#f5e3c7': 'bg-[#f5e3c7]',
  '#dfe8d8': 'bg-[#dfe8d8]',
};

/** Formats an integer cent amount as USD currency. */
export function formatMoney(cents: number): string {
  return USD_FORMATTER.format(cents / 100);
}

/** Alias kept for concise component formatting. */
export const money = formatMoney;

/** Computes integer subtotal, shipping, and order total in cents. */
export function calculateTotals(
  items: ReadonlyArray<{ priceCents: number; quantity: number }>,
): OrderTotals {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );
  const shippingCents =
    subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
  return {
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
  };
}

/** Maps known sample hex colors to static Tailwind utility classes. */
export function getSwatchBgClass(hexColor: string): string {
  return SWATCH_BG_CLASSES[hexColor.toLowerCase()] ?? 'bg-[#eeeee2]';
}

/** Filters and sorts catalog products without mutating the source array. */
export function filterAndSortProducts(
  products: readonly Product[],
  category: string,
  search: string,
  sort: SortOption,
): Product[] {
  const normalizedQuery = search.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory =
      category === 'All snacks' || product.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return `${product.name} ${product.description}`
      .toLowerCase()
      .includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-low':
        return a.priceCents - b.priceCents;
      case 'price-high':
        return b.priceCents - a.priceCents;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'popular':
      default:
        return a.id - b.id;
    }
  });
}

/** Joins persisted cart items against live catalog products. */
export function hydrateCartLines(
  cart: readonly CartItem[],
  products: readonly Product[],
): CartLine[] {
  const byId = new Map(products.map((product) => [product.id, product]));
  const lines: CartLine[] = [];
  for (const item of cart) {
    const product = byId.get(item.productId);
    if (!product) continue;
    lines.push({
      productId: item.productId,
      quantity: item.quantity,
      slug: product.slug,
      name: product.name,
      priceCents: product.priceCents,
      weight: product.weight,
      emoji: product.emoji,
      color: product.color,
      stock: product.stock,
    });
  }
  return lines;
}

/** Formats an ISO YYYY-MM-DD article date in UTC. */
export function formatArticleDate(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Formats an order timestamp for display in the account history. */
export function formatOrderDate(dateInput: string | Date): string {
  return new Date(dateInput).toLocaleDateString('en-GB');
}

/** Normalizes query string sort parameters to a valid SortOption. */
export function parseSortOption(value: string | null): SortOption {
  if (
    value === 'price-low' ||
    value === 'price-high' ||
    value === 'name' ||
    value === 'popular'
  ) {
    return value;
  }
  return 'popular';
}
