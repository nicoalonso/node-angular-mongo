// istanbul ignore file
import { Schema } from 'mongoose';
import { BookDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/book-descriptor.schema';

export const BorrowLineSchema = new Schema(
  {
    _id: { type: String },
    borrow: { type: String, ref: 'Borrow' },
    book: BookDescriptorSchema,
    returned: Boolean,
    returnedDate: Date,
    penalty: Boolean,
    penaltyAmount: Number,
  },
  { collection: 'borrowLines' },
);
