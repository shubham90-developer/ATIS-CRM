import { Document } from 'mongoose';

export type CollectionStatus = 'paid' | 'unpaid' | 'pending';
export type CollectionPriority = 'critical' | 'high' | 'medium' | 'low';
export type PaymentMethod =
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

export interface ICollection extends Document {
  projectName: string;
  quotationNumber?: string;
  lpoNumber?: string;
  status: CollectionStatus;
  priority: CollectionPriority;
  ownerName?: string;
  ownerMobile?: string;
  ownerEmail?: string;
  ownerAddress?: string;
  totalAmount: number;
  firstInstallment?: number;
  secondInstallment?: number;
  thirdInstallment?: number;
  advanceAmount?: number;
  additionalCharges?: number;
  tax?: number;
  gst?: number;
  discount?: number;
  receivedAmount: number;
  pendingAmount: number;
  paymentMethod?: PaymentMethod;
  paymentDate?: Date;
  dueDate?: Date;
  duration?: string;
  assignedTo?: string;
  progress: number; // 0-100
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
