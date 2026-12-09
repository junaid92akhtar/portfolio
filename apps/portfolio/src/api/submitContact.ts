import { z } from 'zod';
import { createEndpoint, ZiteError } from 'zitejs/backend';
import { zite } from 'zitejs/db';

export default createEndpoint({
  description: 'Saves a message sent from the portfolio contact form',
  inputSchema: z.object({
    name: z.string(),
    email: z.string(),
    phone: z.string().optional(),
    message: z.string().optional(),
  }),
  outputSchema: z.object({ success: z.boolean() }),
  execute: async ({ input }) => {
    const parsed = z
      .object({
        name: z.string().trim().min(1).max(200),
        email: z.string().trim().email().max(200),
        phone: z.string().trim().max(40).optional(),
        message: z.string().trim().max(5000).optional(),
      })
      .safeParse(input);
    if (!parsed.success) {
      throw new ZiteError({ code: 'BAD_REQUEST', message: 'Invalid input', userFacingMessage: 'Please check your details and try again.' });
    }
    const d = parsed.data;
    await zite.contactMessages.create({
      record: { name: d.name, email: d.email, phone: d.phone || undefined, projectDescription: d.message || undefined },
    });
    return { success: true };
  },
});
