// istanbul ignore file
import { Schema } from 'mongoose';
import { AuthorDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/author-descriptor.schema';
import { EditorialDescriptorSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/editorial-descriptor.schema';
import { BookDetailSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/book-detail.schema';
import { BookSaleSchema } from '@/Infrastructure/Persistence/Mongoose/Mapping/book-sale.schema';

export const BookSchema = new Schema(
  {
    _id: { type: String },
    title: String,
    description: String,
    author: AuthorDescriptorSchema,
    editorial: EditorialDescriptorSchema,
    detail: BookDetailSchema,
    sale: BookSaleSchema,
    stock: Number,
    createdBy: String,
    createdAt: Date,
    updatedBy: String,
    updatedAt: Date,
  },
  { collection: 'books' },
);
