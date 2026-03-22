// istanbul ignore file
import { Schema } from 'mongoose';

export const EnterpriseContactSchema = new Schema(
  {
    email: String,
    website: String,
    phone1: String,
    phone2: String,
  },
  { _id: false },
);
