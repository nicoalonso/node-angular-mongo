import { Payload, PayloadInput } from '@/Domain/Identity/payload';
import {
  BookDetailInput,
  BookDetailPayload,
} from '@/Application/Book/Creator/Payload/book-detail.payload';
import {
  BookSaleInput,
  BookSalePayload,
} from '@/Application/Book/Creator/Payload/book-sale.payload';

export interface BookCreateInput {
  title: string;
  description: string;
  authorId: string;
  editorialId: string;
  detail: BookDetailInput;
  sale: BookSaleInput;
}

export class BookCreatePayload extends Payload {
  protected title: string;
  protected description: string;
  protected authorId: string;
  protected editorialId: string;
  protected detail: BookDetailPayload;
  protected sale: BookSalePayload;

  constructor(payload: Partial<BookCreateInput>) {
    super(payload as PayloadInput);

    this.title = this.valet.toString(payload.title)!;
    this.description = this.valet.toString(payload.description)!;
    this.authorId = this.valet.toString(payload.authorId)!;
    this.editorialId = this.valet.toString(payload.editorialId)!;
    this.detail = new BookDetailPayload(payload.detail ?? {});
    this.sale = new BookSalePayload(payload.sale ?? {});
  }

  getTitle(): string {
    return this.title;
  }

  getDescription(): string {
    return this.description;
  }

  getAuthorId(): string {
    return this.authorId;
  }

  getEditorialId(): string {
    return this.editorialId;
  }

  getDetail(): BookDetailPayload {
    return this.detail;
  }

  getSale(): BookSalePayload {
    return this.sale;
  }
}
