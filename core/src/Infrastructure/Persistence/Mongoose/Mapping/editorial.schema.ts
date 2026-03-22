// istanbul ignore file
import { Schema } from 'mongoose';
import { AddressSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/address.schema';
import { EnterpriseContactSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/enterprise-contact.schema';

export const EditorialSchema = new Schema(
  {
    _id: { type: String },
    name: String,
    comercialName: String,
    contact: EnterpriseContactSchema,
    address: AddressSchema,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'editorials' },
);
