import { BaseMother } from './Base/base-mother';
import { SaleMother } from './sale.mother';
import { BookMother } from './book.mother';
import { SaleLine } from '@/Domain/Sale/sale-line';

interface SaleLineValues {
  sale: ReturnType<typeof SaleMother.johnDoeSale1>;
  book: ReturnType<typeof BookMother.donQuijote>;
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

const JOHN_SALE_1_LINE_1 = {
  sale: SaleMother.johnDoeSale1,
  book: BookMother.donQuijote,
  quantity: 2,
  price: 10.0,
  discount: 0.0,
  total: 20.0,
};

const JOHN_SALE_1_LINE_2 = {
  sale: SaleMother.johnDoeSale1,
  book: BookMother.romeoAndJuliet,
  quantity: 1,
  price: 12.0,
  discount: 0.0,
  total: 12.0,
};

const JOHN_SALE_2_LINE_1 = {
  sale: SaleMother.johnDoeSale1,
  book: BookMother.romeoAndJuliet,
  quantity: 3,
  price: 11.0,
  discount: 5.0,
  total: 31.35,
};

type SaleLineFixture = typeof JOHN_SALE_1_LINE_1;

export class SaleLineMother extends BaseMother {
  static johnSale1Line1(
    this: void,
    overrides?: Partial<SaleLineValues>,
  ): SaleLine {
    return SaleLineMother.create(JOHN_SALE_1_LINE_1, overrides);
  }

  static johnSale1Line2(
    this: void,
    overrides?: Partial<SaleLineValues>,
  ): SaleLine {
    return SaleLineMother.create(JOHN_SALE_1_LINE_2, overrides);
  }

  static johnSale2Line1(
    this: void,
    overrides?: Partial<SaleLineValues>,
  ): SaleLine {
    return SaleLineMother.create(JOHN_SALE_2_LINE_1, overrides);
  }

  protected static create(
    values: SaleLineFixture,
    overrides?: Partial<SaleLineValues>,
  ): SaleLine {
    const fields: SaleLineValues = SaleLineMother.merge(values, overrides);

    return SaleLine.create(
      fields.sale,
      fields.book,
      fields.quantity,
      fields.price,
      fields.discount,
      fields.total,
    );
  }
}
