// istanbul ignore file
import { Schema } from 'mongoose';

export const AddressSchema = new Schema(
  {
    street: String,
    postalCode: String,
    city: String,
    province: String,
    country: String,
  },
  { _id: false },
);
