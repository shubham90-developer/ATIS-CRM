import { z } from 'zod';

const statusEnum = z.enum(['active', 'inactive']);

const optionalDate = z
  .union([z.string(), z.date()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null || val === '') return undefined;
    const d = val instanceof Date ? val : new Date(val);
    if (isNaN(d.getTime())) throw new Error('Invalid date format');
    return d;
  });

export const teamMemberValidation = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  employeeId: z.string().optional(),
  designation: z.string().optional(),
  email: z.union([z.string().email('Invalid email format'), z.string().length(0)]).optional(),
  mobile: z.string().optional(),
  joiningDate: optionalDate,
  status: statusEnum.optional(),
  avatar: z.string().optional(),
});

export const teamMemberUpdateValidation = z.object({
  name: z.string().min(2).optional(),
  employeeId: z.string().optional(),
  designation: z.string().optional(),
  email: z.union([z.string().email('Invalid email format'), z.string().length(0)]).optional(),
  mobile: z.string().optional(),
  joiningDate: optionalDate,
  status: statusEnum.optional(),
  avatar: z.string().optional(),
  isDeleted: z.boolean().optional(),
});
