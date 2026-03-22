// istanbul ignore file
import { Schema } from 'mongoose';
import { BookDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/book-descriptor.schema';

export const PurchaseLineSchema = new Schema(
  {
    _id: { type: String },
    purchase: { type: String, ref: 'Purchase' },
    book: BookDescriptorSchema,
    quantity: Number,
    unitPrice: Number,
    discountPercentage: Number,
    total: Number,
  },
  { collection: 'purchaseLines' },
);
