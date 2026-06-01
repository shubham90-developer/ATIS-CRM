import { Document } from 'mongoose';

export interface INote extends Document {
  content: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
