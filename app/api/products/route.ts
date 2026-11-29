import { handleApiError } from '@/server/middleware/errorHandler';
import { getCatalogProducts } from '@/server/services/catalog/catalogService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const result = await getCatalogProducts();
    return jsonNoStore(result);
  } catch (error) {
    return handleApiError(error);
  }
}
