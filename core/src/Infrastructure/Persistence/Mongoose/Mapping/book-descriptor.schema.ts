// istanbul ignore file
import { Schema } from 'mongoose';

export const BookDescriptorSchema = new Schema(
  {
    id: String,
    title: String,
    isbn: String,
  },
  { _id: false },
);
