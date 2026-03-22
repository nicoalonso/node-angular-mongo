// istanbul ignore file
import { Schema } from 'mongoose';

export const PurchaseInvoiceSchema = new Schema(
  {
    number: String,
    amount: Number,
    taxes: Number,
    total: Number,
  },
  { _id: false },
);
