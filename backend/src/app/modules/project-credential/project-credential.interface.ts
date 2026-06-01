import { Document } from 'mongoose';

export interface IProjectCredential extends Document {
  projectName: string;
  description: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
