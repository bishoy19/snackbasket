import { handleApiError } from '@/server/middleware/errorHandler';
import { prepareMutationRequest } from '@/server/middleware/requestGuard';
import { createContactMessage } from '@/server/services/contact/contactService';
import { jsonNoStore } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await prepareMutationRequest(req);
    const result = await createContactMessage(body);
    return jsonNoStore(result, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
