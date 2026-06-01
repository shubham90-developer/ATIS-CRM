import mongoose, { Schema } from 'mongoose';
import { ITeamMember } from './team-member.interface';

const TeamMemberSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    employeeId: { type: String, default: '', trim: true },
    designation: { type: String, default: '', trim: true },
    email: { type: String, default: '', trim: true, lowercase: true },
    mobile: { type: String, default: '', trim: true },
    joiningDate: { type: Date },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    avatar: { type: String, default: '' },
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

export const TeamMember = mongoose.model<ITeamMember>('TeamMember', TeamMemberSchema);
