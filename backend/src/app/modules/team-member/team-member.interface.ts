import { Document } from 'mongoose';

export type TeamMemberStatus = 'active' | 'inactive';

export interface ITeamMember extends Document {
  name: string;
  employeeId?: string;
  designation?: string;
  email?: string;
  mobile?: string;
  joiningDate?: Date;
  status: TeamMemberStatus;
  avatar?: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
