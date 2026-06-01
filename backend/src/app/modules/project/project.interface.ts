import { Document, Types } from 'mongoose';

export type ProjectStatus =
  | 'new'
  | 'in_progress'
  | 'on_hold'
  | 'completed'
  | 'cancelled';

export type ProjectPriority = 'critical' | 'high' | 'medium' | 'low';

export interface IProject extends Document {
  name: string;
  description?: string;
  quotationNumber?: string;
  lpoNumber?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  projectType?: string;
  assignedMembers: string[];
  ownerName?: string;
  ownerMobile?: string;
  ownerEmail?: string;
  ownerAddress?: string;
  projectManager?: string;
  startDate?: Date;
  endDate?: Date;
  duration?: string;
  progress: number; // 0-100
  file?: string;
  refUrl?: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
