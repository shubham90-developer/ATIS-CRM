import { z } from 'zod';

export const projectCredentialValidation = z.object({
  projectName: z.string().min(2, 'Project name must be at least 2 characters'),
  description: z.string().optional(),
});

export const projectCredentialUpdateValidation = z.object({
  projectName: z.string().min(2).optional(),
  description: z.string().optional(),
  isDeleted: z.boolean().optional(),
});
