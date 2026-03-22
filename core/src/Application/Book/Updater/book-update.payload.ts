import {
  BookCreateInput,
  BookCreatePayload,
} from '@/Application/Book/Creator/book-create.payload';

export type BookUpdateInput = BookCreateInput;

export class BookUpdatePayload extends BookCreatePayload {}
