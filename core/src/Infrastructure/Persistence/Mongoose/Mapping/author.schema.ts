// istanbul ignore file
import { Schema } from 'mongoose';

export const AuthorSchema = new Schema(
  {
    _id: { type: String },
    name: String,
    realName: String,
    genres: String,
    biography: String,
    nationality: String,
    birthDate: Date,
    deathDate: Date,
    photoUrl: String,
    website: String,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'authors' },
);
