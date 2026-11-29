import { requireSessionUser } from '@/server/middleware/authGuard';
import { handleApiError } from '@/server/middleware/errorHandler';
import { prepareMutationRequest } from '@/server/middleware/requestGuard';
import {
  createTransactionalOrder,
  listUserOrders,
} from '@/server/services/orders/orderService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const claims = await requireSessionUser('Sign in to see your orders.');
    const orders = await listUserOrders(Number(claims.sub));
    return jsonNoStore({ orders });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    const body = await prepareMutationRequest(req);
    const claims = await requireSessionUser(
      'Please sign in before checking out.',
    );
    const result = await createTransactionalOrder(Number(claims.sub), body);
    return jsonNoStore(result, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
