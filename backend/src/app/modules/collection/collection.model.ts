import mongoose, { Schema } from 'mongoose';
import { ICollection } from './collection.interface';

const CollectionSchema: Schema = new Schema(
  {
    projectName: { type: String, required: true, trim: true },
    quotationNumber: { type: String, default: '', trim: true },
    lpoNumber: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['paid', 'unpaid', 'pending'],
      default: 'pending',
    },
    priority: {
      type: String,
      enum: ['critical', 'high', 'medium', 'low'],
      default: 'medium',
    },
    ownerName: { type: String, default: '', trim: true },
    ownerMobile: { type: String, default: '', trim: true },
    ownerEmail: { type: String, default: '', trim: true, lowercase: true },
    ownerAddress: { type: String, default: '', trim: true },
    totalAmount: { type: Number, required: true, default: 0 },
    firstInstallment: { type: Number, default: 0 },
    secondInstallment: { type: Number, default: 0 },
    thirdInstallment: { type: Number, default: 0 },
    advanceAmount: { type: Number, default: 0 },
    additionalCharges: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    gst: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    receivedAmount: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    paymentMethod: {
      type: String,
      enum: ['cash', 'cheque', 'dd', 'bank_transfer', 'card', 'upi', 'gpay', 'phonepe', 'paytm', 'wallet'],
    },
    paymentDate: { type: Date },
    dueDate: { type: Date },
    duration: { type: String, default: '', trim: true },
    assignedTo: { type: String, default: '', trim: true },
    progress: { type: Number, default: 0, min: 0, max: 100 },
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

// Auto-calc pending amount when the relevant fields are set.
// Pending = (totalAmount + additionalCharges + tax + gst - discount) - (advanceAmount + receivedAmount)
CollectionSchema.pre('save', function (this: any, next) {
  const trackedFields = [
    'totalAmount',
    'additionalCharges',
    'tax',
    'gst',
    'discount',
    'advanceAmount',
    'receivedAmount',
  ];
  const shouldRecalc = trackedFields.some((f) => this.isModified(f));
  if (shouldRecalc) {
    const total = this.totalAmount || 0;
    const additional = this.additionalCharges || 0;
    const tax = this.tax || 0;
    const gst = this.gst || 0;
    const discount = this.discount || 0;
    const advance = this.advanceAmount || 0;
    const received = this.receivedAmount || 0;
    const grandTotal = total + additional + tax + gst - discount;
    this.pendingAmount = Math.max(grandTotal - advance - received, 0);
  }
  next();
});

export const Collection = mongoose.model<ICollection>('Collection', CollectionSchema);
