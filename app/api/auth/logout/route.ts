import { handleApiError } from '@/server/middleware/errorHandler';
import { prepareMutationRequest } from '@/server/middleware/requestGuard';
import { logoutUser } from '@/server/services/auth/authService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    await prepareMutationRequest(req);
    await logoutUser();
    return jsonNoStore({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
