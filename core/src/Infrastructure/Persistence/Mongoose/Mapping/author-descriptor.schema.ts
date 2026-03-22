// istanbul ignore file
import { Schema } from 'mongoose';

export const AuthorDescriptorSchema = new Schema(
  {
    id: String,
    name: String,
  },
  { _id: false },
);
