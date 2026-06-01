import { Document, Types } from 'mongoose';

export type InvoiceStatus = 'paid' | 'pending' | 'cancel';

export type InvoicePaymentMethod =
  | 'cash'
  | 'cheque'
  | 'dd'
  | 'bank_transfer'
  | 'card'
  | 'upi'
  | 'gpay'
  | 'phonepe'
  | 'paytm'
  | 'wallet';

export interface IIssuedFrom {
  name?: string;
  email?: string;
  address?: string;
  phone?: string;
}

export interface IInvoice extends Document {
  projectId?: Types.ObjectId;
  invoiceNumber: string;
  issueDate?: Date;
  dueDate?: Date;
  status: InvoiceStatus;
  paymentMethod?: InvoicePaymentMethod;
  issuedFrom: IIssuedFrom;
  firstInstallment?: number;
  secondInstallment?: number;
  thirdInstallment?: number;
  totalAmount: number;
  discount: number;
  estimatedTax: number;
  gst: number;
  grandTotal: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
