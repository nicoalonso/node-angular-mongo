import { BaseMother } from './Base/base-mother';
import { MotherMapping } from './Base/mother-mapping';
import { BookDetail } from '@/Domain/Book/book-detail';

interface BookDetailValues {
  edition: string;
  isbn: string;
  language: string;
  publishedAt: Date;
  pages: number;
}

const VALID = {
  edition: '001',
  isbn: '978-1234567890',
  language: 'English',
  publishedAt: ['2020-01-01', MotherMapping.DATE],
  pages: 100,
};

const QUIJOTE = {
  edition: '001',
  isbn: '978-1234567890',
  language: 'Spanish',
  publishedAt: ['1615-01-01', MotherMapping.DATE],
  pages: 100,
};

type BookDetailFixture = typeof VALID;

export class BookDetailMother extends BaseMother {
  static valid(this: void, overrides?: Partial<BookDetailValues>): BookDetail {
    return BookDetailMother.create(VALID, overrides);
  }

  static quijote(
    this: void,
    overrides?: Partial<BookDetailValues>,
  ): BookDetail {
    return BookDetailMother.create(QUIJOTE, overrides);
  }

  protected static create(
    values: BookDetailFixture,
    overrides?: Partial<BookDetailValues>,
  ): BookDetail {
    const fields: BookDetailValues = BookDetailMother.merge<
      BookDetailFixture,
      BookDetailValues
    >(values, overrides);

    return BookDetail.create(
      fields.edition,
      fields.isbn,
      fields.language,
      fields.publishedAt,
      fields.pages,
    );
  }
}
