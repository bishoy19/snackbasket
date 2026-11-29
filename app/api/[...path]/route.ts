import { handleApiError } from '@/server/middleware/errorHandler';
import { prepareMutationRequest } from '@/server/middleware/requestGuard';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET() {
  return jsonNoStore({ error: 'Not found' }, 404);
}

export async function POST(req: Request) {
  try {
    await prepareMutationRequest(req);
    return jsonNoStore({ error: 'Not found' }, 404);
  } catch (error) {
    return handleApiError(error);
  }
}
