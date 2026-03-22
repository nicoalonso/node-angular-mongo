// istanbul ignore file
import { Schema } from 'mongoose';

export const EditorialDescriptorSchema = new Schema(
  {
    id: String,
    name: String,
  },
  { _id: false },
);
