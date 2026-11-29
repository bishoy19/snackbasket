import { contactSchema } from '@/helpers/contact/contact.schema';
import { getDb } from '@/server/models';

export async function createContactMessage(payload: unknown) {
  const input = contactSchema.parse(payload);
  const db = getDb();
  await db.Contact.create(input);

  return {
    ok: true as const,
    message:
      'Your message has been saved in this project database. No email was sent.',
  };
}
