import { handleApiError } from '@/server/middleware/errorHandler';
import { getHealthStatus } from '@/server/services/catalog/catalogService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return jsonNoStore(getHealthStatus());
  } catch (error) {
    return handleApiError(error);
  }
}
