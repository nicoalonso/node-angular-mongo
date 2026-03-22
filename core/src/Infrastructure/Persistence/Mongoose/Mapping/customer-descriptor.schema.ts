// istanbul ignore file
import { Schema } from 'mongoose';

export const CustomerDescriptorSchema = new Schema(
  {
    id: String,
    name: String,
    surname: String,
    vatNumber: String,
    number: String,
  },
  { _id: false },
);
