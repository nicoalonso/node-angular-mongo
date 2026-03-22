// istanbul ignore file
import { Schema } from 'mongoose';

export const SaleInvoiceSchema = new Schema(
  {
    date: Date,
    amount: Number,
    taxPercentage: Number,
    taxes: Number,
    total: Number,
  },
  { _id: false },
);
