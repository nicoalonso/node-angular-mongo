import { BaseMother } from './Base/base-mother';
import { BookSale } from '@/Domain/Book/book-sale';

interface BookSaleValues {
  saleable: boolean;
  price: number;
  discount: number;
}

const VALID = {
  saleable: true,
  price: 100.0,
  discount: 10.0,
};

type BookSaleFixture = typeof VALID;

export class BookSaleMother extends BaseMother {
  static valid(this: void, overrides?: Partial<BookSaleValues>): BookSale {
    return BookSaleMother.create(VALID, overrides);
  }

  protected static create(
    values: BookSaleFixture,
    overrides?: Partial<BookSaleValues>,
  ): BookSale {
    const fields: BookSaleValues = BookSaleMother.merge<
      BookSaleFixture,
      BookSaleValues
    >(values, overrides);

    return BookSale.create(fields.saleable, fields.price, fields.discount);
  }
}
