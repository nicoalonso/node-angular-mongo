// istanbul ignore file
import { Schema } from 'mongoose';

export const BookSaleSchema = new Schema(
  {
    saleable: Boolean,
    price: Number,
    discount: Number,
  },
  { _id: false },
);
