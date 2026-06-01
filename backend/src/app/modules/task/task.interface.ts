import { Document, Types } from 'mongoose';

export type TaskStatus = 'new' | 'scheduled' | 'progress' | 'completed';
export type TaskPriority = 'critical' | 'high' | 'medium' | 'low';
export type TaskCreatedIn = 'team_lead' | 'project_manager' | 'bdm' | 'ceo';

export interface ITask extends Document {
  projectId?: Types.ObjectId;
  projectName?: string;
  title: string;
  description?: string;
  subtitle?: string;
  attachment?: string;
  createdIn?: TaskCreatedIn;
  projectType?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: string;
  scheduledFor?: Date;
  estimatedTime?: string;
  dueDate?: Date;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
