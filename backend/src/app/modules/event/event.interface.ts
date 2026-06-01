import { Document } from 'mongoose';

export type EventCategory =
  | 'bg-primary'
  | 'bg-secondary'
  | 'bg-success'
  | 'bg-info'
  | 'bg-warning'
  | 'bg-danger'
  | 'bg-dark';

export interface IEvent extends Document {
  title: string;
  description?: string;
  category: EventCategory;
  start?: Date;
  end?: Date;
  allDay: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
