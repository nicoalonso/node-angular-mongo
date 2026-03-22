// istanbul ignore file
import { Schema } from 'mongoose';

export const MembershipSchema = new Schema(
  {
    number: String,
    active: Boolean,
    endedAt: Date,
  },
  { _id: false },
);
