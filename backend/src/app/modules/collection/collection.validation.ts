import { z } from 'zod';

const statusEnum = z.enum(['paid', 'unpaid', 'pending']);
const priorityEnum = z.enum(['critical', 'high', 'medium', 'low']);
const paymentMethodEnum = z.enum([
  'cash',
  'cheque',
  'dd',
  'bank_transfer',
  'card',
  'upi',
  'gpay',
  'phonepe',
  'paytm',
  'wallet',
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

const optionalNumber = z
  .union([z.number(), z.string()])
  .optional()
  .transform((val) => {
    if (val === undefined || val === null || val === '') return undefined;
    const n = typeof val === 'number' ? val : Number(val);
    if (isNaN(n)) throw new Error('Invalid number');
    return n;
  });

export const collectionValidation = z.object({
  projectName: z.string().min(2, 'Project name must be at least 2 characters'),
  quotationNumber: z.string().optional(),
  lpoNumber: z.string().optional(),
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
  ownerName: z.string().optional(),
  ownerMobile: z.string().optional(),
  ownerEmail: z.union([z.string().email(), z.string().length(0)]).optional(),
  ownerAddress: z.string().optional(),
  totalAmount: optionalNumber,
  firstInstallment: optionalNumber,
  secondInstallment: optionalNumber,
  thirdInstallment: optionalNumber,
  advanceAmount: optionalNumber,
  additionalCharges: optionalNumber,
  tax: optionalNumber,
  gst: optionalNumber,
  discount: optionalNumber,
  receivedAmount: optionalNumber,
  pendingAmount: optionalNumber,
  paymentMethod: paymentMethodEnum.optional(),
  paymentDate: optionalDate,
  dueDate: optionalDate,
  duration: z.string().optional(),
  assignedTo: z.string().optional(),
  progress: optionalNumber,
});

export const collectionUpdateValidation = z.object({
  projectName: z.string().min(2).optional(),
  quotationNumber: z.string().optional(),
  lpoNumber: z.string().optional(),
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
  ownerName: z.string().optional(),
  ownerMobile: z.string().optional(),
  ownerEmail: z.union([z.string().email(), z.string().length(0)]).optional(),
  ownerAddress: z.string().optional(),
  totalAmount: optionalNumber,
  firstInstallment: optionalNumber,
  secondInstallment: optionalNumber,
  thirdInstallment: optionalNumber,
  advanceAmount: optionalNumber,
  additionalCharges: optionalNumber,
  tax: optionalNumber,
  gst: optionalNumber,
  discount: optionalNumber,
  receivedAmount: optionalNumber,
  pendingAmount: optionalNumber,
  paymentMethod: paymentMethodEnum.optional(),
  paymentDate: optionalDate,
  dueDate: optionalDate,
  duration: z.string().optional(),
  assignedTo: z.string().optional(),
  progress: optionalNumber,
  isDeleted: z.boolean().optional(),
});
