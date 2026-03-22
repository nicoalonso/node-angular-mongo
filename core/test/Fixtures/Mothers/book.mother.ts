import { BaseMother } from './Base/base-mother';
import { AuthorMother } from './author.mother';
import { EditorialMother } from './editorial.mother';
import { BookDetailMother } from './book-detail.mother';
import { BookSaleMother } from './book-sale.mother';
import { Book } from '@/Domain/Book/book';

interface BookValues {
  title: string;
  description: string;
  author: ReturnType<typeof AuthorMother.shakespeare>;
  editorial: ReturnType<typeof EditorialMother.anaya>;
  detail: ReturnType<typeof BookDetailMother.valid>;
  sale: ReturnType<typeof BookSaleMother.valid>;
  createdBy: string;
}

const ROMEO_AND_JULIET = {
  title: 'Romeo and Juliet',
  description:
    'Romeo and Juliet is a tragedy written by William Shakespeare early in his career about two young star-crossed lovers whose deaths ultimately reconcile their feuding families.',
  author: AuthorMother.shakespeare,
  editorial: EditorialMother.anaya,
  detail: BookDetailMother.valid,
  sale: BookSaleMother.valid,
  createdBy: 'test',
};

const DON_QUIJOTE = {
  title: 'Don Quijote',
  description:
    'Don Quijote de la Mancha is a Spanish novel by Miguel de Cervantes. It follows the adventures of a nobleman who reads so many chivalric romances that he loses his sanity and decides to become a knight-errant, reviving chivalry and serving his nation.',
  author: AuthorMother.cervantes,
  editorial: EditorialMother.anaya,
  detail: BookDetailMother.quijote,
  sale: BookSaleMother.valid,
  createdBy: 'test',
};

type BookFixture = typeof ROMEO_AND_JULIET;

export class BookMother extends BaseMother {
  static romeoAndJuliet(this: void, overrides?: Partial<BookValues>): Book {
    return BookMother.create(ROMEO_AND_JULIET, overrides);
  }

  static donQuijote(this: void, overrides?: Partial<BookValues>): Book {
    return BookMother.create(DON_QUIJOTE, overrides);
  }

  protected static create(
    values: BookFixture,
    overrides?: Partial<BookValues>,
  ): Book {
    const fields: BookValues = BookMother.merge(values, overrides);

    return Book.create(
      fields.title,
      fields.description,
      fields.author,
      fields.editorial,
      fields.detail,
      fields.sale,
      fields.createdBy,
    );
  }
}
