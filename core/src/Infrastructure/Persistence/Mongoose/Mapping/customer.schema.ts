// istanbul ignore file
import { Schema } from 'mongoose';
import { MembershipSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/membership.schema';
import { ContactInfoSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/contact-info.schema';
import { AddressSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/address.schema';

export const CustomerSchema = new Schema(
  {
    _id: { type: String },
    name: String,
    surname: String,
    membership: MembershipSchema,
    contact: ContactInfoSchema,
    address: AddressSchema,
    vatNumber: String,
  },
  { collection: 'customers' },
);
