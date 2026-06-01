import { z } from 'zod';

const taskStatusEnum = z.enum(['new', 'scheduled', 'progress', 'completed']);
const taskPriorityEnum = z.enum(['critical', 'high', 'medium', 'low']);
const createdInEnum = z.enum(['team_lead', 'project_manager', 'bdm', 'ceo']);

const optionalDate = z
  .union([z.string(), z.date()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null || val === '') return undefined;
    const d = val instanceof Date ? val : new Date(val);
    if (isNaN(d.getTime())) throw new Error('Invalid date format');
    return d;
  });

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId')
  .optional();

export const taskValidation = z.object({
  projectId: objectIdSchema,
  projectName: z.string().optional(),
  title: z.string().min(2, 'Task title must be at least 2 characters'),
  description: z.string().optional(),
  subtitle: z.string().optional(),
  attachment: z.string().optional(),
  createdIn: createdInEnum.optional(),
  projectType: z.string().optional(),
  status: taskStatusEnum.optional(),
  priority: taskPriorityEnum.optional(),
  assignee: z.string().optional(),
  scheduledFor: optionalDate,
  estimatedTime: z.string().optional(),
  dueDate: optionalDate,
});

export const taskUpdateValidation = z.object({
  projectId: objectIdSchema,
  projectName: z.string().optional(),
  title: z.string().min(2, 'Task title must be at least 2 characters').optional(),
  description: z.string().optional(),
  subtitle: z.string().optional(),
  attachment: z.string().optional(),
  createdIn: createdInEnum.optional(),
  projectType: z.string().optional(),
  status: taskStatusEnum.optional(),
  priority: taskPriorityEnum.optional(),
  assignee: z.string().optional(),
  scheduledFor: optionalDate,
  estimatedTime: z.string().optional(),
  dueDate: optionalDate,
  isDeleted: z.boolean().optional(),
});

export const taskStatusUpdateValidation = z.object({
  status: taskStatusEnum,
});
