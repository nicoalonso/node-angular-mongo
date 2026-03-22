// istanbul ignore file
import { Schema } from 'mongoose';

export const ContactInfoSchema = new Schema(
  {
    email: String,
    phone1: String,
    phone2: String,
  },
  { _id: false },
);
