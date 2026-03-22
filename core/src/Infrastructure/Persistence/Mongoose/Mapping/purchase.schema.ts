// istanbul ignore file
import { Schema } from 'mongoose';
import { ProviderDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/provider-descriptor.schema';
import { PurchaseInvoiceSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/purchase-invoice.schema';

export const PurchaseSchema = new Schema(
  {
    _id: { type: String },
    provider: ProviderDescriptorSchema,
    purchasedAt: Date,
    invoice: PurchaseInvoiceSchema,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'purchases' },
);
