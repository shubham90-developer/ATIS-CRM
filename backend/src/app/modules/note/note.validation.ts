import { z } from 'zod';

export const noteValidation = z.object({
  content: z.string().optional(),
});

export const noteUpdateValidation = z.object({
  content: z.string().optional(),
  isDeleted: z.boolean().optional(),
});
