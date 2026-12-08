import { z } from 'zod'

export const eventInputSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    category: z.string().trim().min(1).max(80),
    description: z.string().trim().max(5000).optional().nullable(),
    date: z.coerce.date(),
    location: z.string().trim().min(1).max(300),
    status: z.enum(['Draft', 'Published']),
    registrationType: z.enum(['native', 'external', 'none']).default('native'),
    capacity: z.coerce.number().int().positive().nullable().optional(),
    registrationUrl: z
      .union([z.string().url(), z.literal('')])
      .optional()
      .nullable(),
  })
  .superRefine((input, context) => {
    if (input.registrationType === 'external' && !input.registrationUrl) {
      context.addIssue({
        code: 'custom',
        path: ['registrationUrl'],
        message: 'A registration URL is required for external registration',
      })
    }
  })
  .transform((input) => ({
    ...input,
    description: input.description || null,
    capacity: input.capacity ?? null,
    registrationUrl: input.registrationType === 'external' ? input.registrationUrl || null : null,
  }))
