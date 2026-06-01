import { z } from 'zod';

const projectStatusEnum = z.enum([
  'new',
  'in_progress',
  'on_hold',
  'completed',
  'cancelled',
]);

const projectPriorityEnum = z.enum(['critical', 'high', 'medium', 'low']);

// Accepts string / array of strings / JSON-stringified array and normalizes to string[]
const assignedMembersSchema = z
  .union([z.string(), z.array(z.string())])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null) return [] as string[];
    if (Array.isArray(val)) return val.filter((v) => typeof v === 'string' && v.trim() !== '');
    const trimmed = val.trim();
    if (trimmed === '') return [] as string[];
    // Try JSON parse for `["a","b"]` style payloads from multipart/form-data
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .map((v) => String(v))
          .filter((v) => v.trim() !== '');
      }
    } catch {
      // fallthrough to comma-split
    }
    return trimmed
      .split(',')
      .map((v) => v.trim())
      .filter((v) => v !== '');
  });

const optionalDate = z
  .union([z.string(), z.date()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null || val === '') return undefined;
    const d = val instanceof Date ? val : new Date(val);
    if (isNaN(d.getTime())) {
      throw new Error('Invalid date format');
    }
    return d;
  });

const optionalNumber = z
  .union([z.number(), z.string()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null || val === '') return undefined;
    const n = typeof val === 'number' ? val : Number(val);
    if (isNaN(n)) throw new Error('Invalid number');
    return n;
  });

export const projectValidation = z.object({
  name: z.string().min(2, 'Project name must be at least 2 characters long'),
  description: z.string().optional(),
  quotationNumber: z.string().optional(),
  lpoNumber: z.string().optional(),
  status: projectStatusEnum.optional(),
  priority: projectPriorityEnum.optional(),
  projectType: z.string().optional(),
  assignedMembers: assignedMembersSchema,
  ownerName: z.string().optional(),
  ownerMobile: z.string().optional(),
  ownerEmail: z
    .union([z.string().email('Invalid email format'), z.string().length(0)])
    .optional(),
  ownerAddress: z.string().optional(),
  projectManager: z.string().optional(),
  startDate: optionalDate,
  endDate: optionalDate,
  duration: z.string().optional(),
  progress: optionalNumber,
  file: z.string().optional(),
  refUrl: z.string().optional(),
});

export const projectUpdateValidation = z.object({
  name: z
    .string()
    .min(2, 'Project name must be at least 2 characters long')
    .optional(),
  description: z.string().optional(),
  quotationNumber: z.string().optional(),
  lpoNumber: z.string().optional(),
  status: projectStatusEnum.optional(),
  priority: projectPriorityEnum.optional(),
  projectType: z.string().optional(),
  assignedMembers: assignedMembersSchema,
  ownerName: z.string().optional(),
  ownerMobile: z.string().optional(),
  ownerEmail: z
    .union([z.string().email('Invalid email format'), z.string().length(0)])
    .optional(),
  ownerAddress: z.string().optional(),
  projectManager: z.string().optional(),
  startDate: optionalDate,
  endDate: optionalDate,
  duration: z.string().optional(),
  progress: optionalNumber,
  file: z.string().optional(),
  refUrl: z.string().optional(),
  isDeleted: z.boolean().optional(),
});
