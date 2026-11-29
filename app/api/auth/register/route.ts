import { handleApiError } from '@/server/middleware/errorHandler';
import { prepareMutationRequest } from '@/server/middleware/requestGuard';
import { registerUser } from '@/server/services/auth/authService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await prepareMutationRequest(req);
    const user = await registerUser(body);
    return jsonNoStore({ user }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
