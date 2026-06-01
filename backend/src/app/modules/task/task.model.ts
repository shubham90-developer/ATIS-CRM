import mongoose, { Schema } from 'mongoose';
import { ITask } from './task.interface';

const TaskSchema: Schema = new Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    projectName: { type: String, default: '', trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    subtitle: { type: String, default: '', trim: true },
    attachment: { type: String, default: '' },
    createdIn: {
      type: String,
      enum: ['team_lead', 'project_manager', 'bdm', 'ceo'],
    },
    projectType: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['new', 'scheduled', 'progress', 'completed'],
      default: 'new',
    },
    priority: {
      type: String,
      enum: ['critical', 'high', 'medium', 'low'],
      default: 'medium',
    },
    assignee: { type: String, default: '', trim: true },
    scheduledFor: { type: Date },
    estimatedTime: { type: String, default: '', trim: true },
    dueDate: { type: Date },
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

export const Task = mongoose.model<ITask>('Task', TaskSchema);
