// istanbul ignore file
import { Schema } from 'mongoose';
import { EnterpriseContactSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/enterprise-contact.schema';
import { AddressSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/address.schema';

export const ProviderSchema = new Schema(
  {
    _id: { type: String },
    name: String,
    comercialName: String,
    contact: EnterpriseContactSchema,
    address: AddressSchema,
    vatNumber: String,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'providers' },
);
