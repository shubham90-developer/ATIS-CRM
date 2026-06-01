import mongoose, { Schema } from 'mongoose';
import { IProject } from './project.interface';

const ProjectSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    quotationNumber: {
      type: String,
      default: '',
      trim: true,
    },
    lpoNumber: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: ['new', 'in_progress', 'on_hold', 'completed', 'cancelled'],
      default: 'new',
    },
    priority: {
      type: String,
      enum: ['critical', 'high', 'medium', 'low'],
      default: 'medium',
    },
    projectType: {
      type: String,
      default: '',
      trim: true,
    },
    assignedMembers: {
      type: [String],
      default: [],
    },
    ownerName: {
      type: String,
      default: '',
      trim: true,
    },
    ownerMobile: {
      type: String,
      default: '',
      trim: true,
    },
    ownerEmail: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
    },
    ownerAddress: {
      type: String,
      default: '',
      trim: true,
    },
    projectManager: {
      type: String,
      default: '',
      trim: true,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    duration: {
      type: String,
      default: '',
      trim: true,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    file: {
      type: String,
      default: '',
    },
    refUrl: {
      type: String,
      default: '',
      trim: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret: any) {
        if (ret.createdAt)
          ret.createdAt = new Date(ret.createdAt).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
          });
        if (ret.updatedAt)
          ret.updatedAt = new Date(ret.updatedAt).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
          });
      },
    },
  }
);

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
