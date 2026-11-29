import type { ContactInput } from '@/helpers/contact/contact.schema';
import { postJson } from '@/services/apiClient';

export interface ContactResponse {
  ok: true;
  message: string;
}

export function postContactMessage(
  payload: ContactInput,
): Promise<ContactResponse> {
  return postJson<ContactResponse>('/api/contact', payload);
}
