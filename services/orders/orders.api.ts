import type { CheckoutInput } from '@/helpers/orders/orders.schema';
import { getJson, postJson } from '@/services/apiClient';
import type { OrderRecord } from '@/types/domain';

export interface OrdersListResponse {
  orders: OrderRecord[];
}

export interface CreateOrderResponse {
  order: {
    id: string;
    totalCents: number;
    status: string;
  };
  notice: string;
}

export function fetchOrders(): Promise<OrdersListResponse> {
  return getJson<OrdersListResponse>(
    '/api/orders',
    'Could not load your orders.',
  );
}

export function postOrder(payload: CheckoutInput): Promise<CreateOrderResponse> {
  return postJson<CreateOrderResponse>('/api/orders', payload);
}
