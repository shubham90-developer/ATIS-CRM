import { z } from 'zod';

const categoryEnum = z.enum([
  'bg-primary',
  'bg-secondary',
  'bg-success',
  'bg-info',
  'bg-warning',
  'bg-danger',
  'bg-dark',
]);

const optionalDate = z
  .union([z.string(), z.date()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null || val === '') return undefined;
    const d = val instanceof Date ? val : new Date(val);
    if (isNaN(d.getTime())) throw new Error('Invalid date format');
    return d;
  });

const optionalBool = z
  .union([z.boolean(), z.string()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null) return undefined;
    if (typeof val === 'boolean') return val;
    return val === 'true';
  });

export const eventValidation = z.object({
  title: z.string().min(1, 'Event title is required'),
  description: z.string().optional(),
  category: categoryEnum.optional(),
  start: optionalDate,
  end: optionalDate,
  allDay: optionalBool,
});

export const eventUpdateValidation = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  category: categoryEnum.optional(),
  start: optionalDate,
  end: optionalDate,
  allDay: optionalBool,
  isDeleted: z.boolean().optional(),
});
