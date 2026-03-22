import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface BookDetailInput {
  edition: string;
  isbn: string;
  language: string;
  publishedAt: string;
  pages: number;
}

export class BookDetailPayload extends Payload {
  protected edition: string;
  protected isbn: string;
  protected language: string;
  protected publishedAt: Date | null;
  protected pages: number;

  constructor(payload: Partial<BookDetailInput>) {
    super(payload as PayloadInput);

    this.edition = this.valet.toString(payload.edition)!;
    this.language = this.valet.toString(payload.language)!;
    this.isbn = this.valet.toString(payload.isbn)!;
    this.publishedAt = this.valet.toDate(payload.publishedAt)!;
    this.pages = this.valet.toInt(payload.pages)!;
  }

  getEdition(): string {
    return this.edition;
  }

  getIsbn(): string {
    return this.isbn;
  }

  getLanguage(): string {
    return this.language;
  }

  getPublishedAt(): Date | null {
    return this.publishedAt;
  }

  getPages(): number {
    return this.pages;
  }
}
