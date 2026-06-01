import mongoose, { Schema } from 'mongoose';
import { IInvoice } from './invoice.interface';

const IssuedFromSchema = new Schema(
  {
    name: { type: String, default: '', trim: true },
    email: { type: String, default: '', trim: true, lowercase: true },
    address: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const InvoiceSchema: Schema = new Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    invoiceNumber: { type: String, required: true, unique: true, trim: true },
    issueDate: { type: Date },
    dueDate: { type: Date },
    status: {
      type: String,
      enum: ['paid', 'pending', 'cancel'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      enum: [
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
      ],
    },
    issuedFrom: { type: IssuedFromSchema, default: () => ({}) },
    firstInstallment: { type: Number, default: 0 },
    secondInstallment: { type: Number, default: 0 },
    thirdInstallment: { type: Number, default: 0 },
    totalAmount: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    estimatedTax: { type: Number, default: 0 },
    gst: { type: Number, default: 0 },
    grandTotal: { type: Number, default: 0 },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret: any) {
        if (ret.createdAt)
          ret.createdAt = new Date(ret.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
        if (ret.updatedAt)
          ret.updatedAt = new Date(ret.updatedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
      },
    },
  }
);

export const Invoice = mongoose.model<IInvoice>('Invoice', InvoiceSchema);
