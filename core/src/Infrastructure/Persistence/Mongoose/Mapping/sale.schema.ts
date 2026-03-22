// istanbul ignore file
import { Schema } from 'mongoose';
import { CustomerDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/customer-descriptor.schema';
import { SaleInvoiceSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/sale-invoice.schema';

export const SaleSchema = new Schema(
  {
    _id: { type: String },
    customer: CustomerDescriptorSchema,
    number: String,
    invoice: SaleInvoiceSchema,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'sales' },
);
