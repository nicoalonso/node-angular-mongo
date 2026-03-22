// istanbul ignore file
import { Schema } from 'mongoose';

export const ProviderDescriptorSchema = new Schema(
  {
    id: String,
    name: String,
  },
  { _id: false },
);
