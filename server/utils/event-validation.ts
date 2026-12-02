import { z } from 'zod'

export const eventInputSchema = z.object({
  title: z.string().trim().min(1).max(200),
  category: z.string().trim().min(1).max(80),
  description: z.string().trim().max(5000).optional().nullable(),
  date: z.coerce.date(),
  location: z.string().trim().min(1).max(300),
  status: z.enum(['Draft', 'Published']),
  registrationUrl: z.union([z.string().url(), z.literal('')]).optional().nullable(),
}).transform((input) => ({
  ...input,
  description: input.description || null,
  registrationUrl: input.registrationUrl || null,
}))