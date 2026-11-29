import { PRODUCTS } from '@/helpers/catalog/catalog.seed';
import { getDb, isDbConfigured } from '@/server/models';

export interface HealthResponse {
  mode: 'database' | 'preview';
  databaseConfigured: boolean;
  currency: 'USD';
  payment: 'demo-pay-on-delivery';
}

export function getHealthStatus(): HealthResponse {
  const databaseConfigured = isDbConfigured();
  return {
    mode: databaseConfigured ? 'database' : 'preview',
    databaseConfigured,
    currency: 'USD',
    payment: 'demo-pay-on-delivery',
  };
}

export async function getCatalogProducts() {
  if (!isDbConfigured()) {
    return { products: PRODUCTS, mode: 'preview' as const };
  }
  const db = getDb();
  const products = await db.Product.findAll({
    order: [['id', 'ASC']],
  });
  return { products, mode: 'database' as const };
}
