// istanbul ignore file
import { Schema } from 'mongoose';

export const BookDetailSchema = new Schema(
  {
    edition: String,
    isbn: String,
    language: String,
    publishedAt: Date,
    pages: Number,
  },
  { _id: false },
);
