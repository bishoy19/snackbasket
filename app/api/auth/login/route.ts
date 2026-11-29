import { handleApiError } from '@/server/middleware/errorHandler';
import { prepareMutationRequest } from '@/server/middleware/requestGuard';
import { loginUser } from '@/server/services/auth/authService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await prepareMutationRequest(req);
    const user = await loginUser(body);
    return jsonNoStore({ user });
  } catch (error) {
    return handleApiError(error);
  }
}
