import mongoose, { Schema } from 'mongoose';
import { IProjectCredential } from './project-credential.interface';

const ProjectCredentialSchema: Schema = new Schema(
  {
    projectName: { type: String, required: true, trim: true },
    description: { type: String, default: '' }, // HTML from rich editor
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

export const ProjectCredential = mongoose.model<IProjectCredential>(
  'ProjectCredential',
  ProjectCredentialSchema
);
