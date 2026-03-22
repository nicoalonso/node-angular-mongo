// istanbul ignore file
import { Schema } from 'mongoose';

export const SequenceNumberSchema = new Schema(
  {
    _id: { type: String },
    number: Number,
    prefix: String,
    type: String,
  },
  { collection: 'sequences' },
);
