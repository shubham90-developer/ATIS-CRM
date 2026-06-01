import { Document } from 'mongoose';

export interface IGeneralSettings extends Document {
  logo?: string;
  username?: string;
  password?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
