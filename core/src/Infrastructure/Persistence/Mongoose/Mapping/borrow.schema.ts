// istanbul ignore file
import { Schema } from 'mongoose';
import { CustomerDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/customer-descriptor.schema';

export const BorrowSchema = new Schema(
  {
    _id: { type: String },
    customer: CustomerDescriptorSchema,
    number: String,
    borrowDate: Date,
    totalBooks: Number,
    dueDate: Date,
    totalReturnedBooks: Number,
    returned: Boolean,
    returnedDate: Date,
    penalty: Boolean,
    penaltyAmount: Number,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'borrows' },
);
