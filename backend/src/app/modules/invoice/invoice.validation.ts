import { z } from 'zod';

const statusEnum = z.enum(['paid', 'pending', 'cancel']);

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

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId')
  .optional();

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

const issuedFromSchema = z
  .union([
    z.object({
      name: z.string().optional(),
      email: z.union([z.string().email(), z.string().length(0)]).optional(),
      address: z.string().optional(),
      phone: z.string().optional(),
    }),
    z.string(),
  ])
  .optional()
  .transform((val) => {
    if (val === undefined) return undefined;
    if (typeof val === 'string') {
      try {
        return JSON.parse(val);
      } catch {
        throw new Error('issuedFrom must be an object or JSON object string');
      }
    }
    return val;
  });

export const invoiceValidation = z.object({
  projectId: objectIdSchema,
  invoiceNumber: z.string().min(1, 'Invoice number is required'),
  issueDate: optionalDate,
  dueDate: optionalDate,
  status: statusEnum.optional(),
  paymentMethod: paymentMethodEnum.optional(),
  issuedFrom: issuedFromSchema,
  firstInstallment: optionalNumber,
  secondInstallment: optionalNumber,
  thirdInstallment: optionalNumber,
  totalAmount: optionalNumber,
  discount: optionalNumber,
  estimatedTax: optionalNumber,
  gst: optionalNumber,
  grandTotal: optionalNumber,
});

export const invoiceUpdateValidation = invoiceValidation
  .partial()
  .extend({ isDeleted: z.boolean().optional() });
