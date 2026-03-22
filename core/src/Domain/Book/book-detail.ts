import { InvalidIsbnError } from '@/Domain/Book/Exception/invalid-isbn.error';
import { InvalidPublishedDateError } from '@/Domain/Book/Exception/invalid-published-date.error';

export class BookDetail {
  private edition: string;
  private isbn: string;
  private language: string;
  private publishedAt: Date;
  private pages: number;

  static create(
    edition: string,
    isbn: string,
    language: string,
    publishedAt: Date,
    pages: number,
  ): BookDetail {
    BookDetail.check(isbn, publishedAt);

    const detail = new BookDetail();
    detail.edition = edition;
    detail.isbn = isbn;
    detail.language = language;
    detail.publishedAt = publishedAt;
    detail.pages = pages;

    return detail;
  }

  private static check(isbn: string, publishedAt: Date): void {
    if (!isbn || isbn.trim() === '') {
      throw new InvalidIsbnError();
    }

    const limit = new Date();
    limit.setHours(0, 0, 0, 0);
    limit.setDate(limit.getDate() + 1);

    if (publishedAt > limit) {
      throw new InvalidPublishedDateError();
    }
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

  getPublishedAt(): Date {
    return this.publishedAt;
  }

  getPages(): number {
    return this.pages;
  }
}
