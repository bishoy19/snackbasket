import { handleApiError } from '@/server/middleware/errorHandler';
import { getCurrentUser } from '@/server/services/auth/authService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getCurrentUser();
    return jsonNoStore({ user });
  } catch (error) {
    return handleApiError(error);
  }
}
