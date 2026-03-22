// istanbul ignore file
import { Schema } from 'mongoose';
import { BookDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/book-descriptor.schema';

export const SaleLineSchema = new Schema(
  {
    _id: { type: String },
    sale: { type: String, ref: 'Sale' },
    book: BookDescriptorSchema,
    quantity: Number,
    price: Number,
    discount: Number,
    total: Number,
  },
  { collection: 'saleLines' },
);
