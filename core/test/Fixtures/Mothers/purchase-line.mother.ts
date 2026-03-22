import { PurchaseLine } from '@/Domain/Purchase/purchase-line';
import { BaseMother } from './Base/base-mother';
import { PurchaseMother } from './purchase.mother';
import { BookMother } from './book.mother';

interface PurchaseLineValues {
  purchase: ReturnType<typeof PurchaseMother.amazonInv1>;
  book: ReturnType<typeof BookMother.romeoAndJuliet>;
  quantity: number;
  unitPrice: number;
  discountPercentage: number;
  total: number;
}

const AMAZON_LINE_1 = {
  purchase: PurchaseMother.amazonInv1,
  book: BookMother.romeoAndJuliet,
  quantity: 2,
  unitPrice: 10.0,
  discountPercentage: 5.0,
  total: 19.0,
};

const AMAZON_LINE_2 = {
  purchase: PurchaseMother.amazonInv1,
  book: BookMother.donQuijote,
  quantity: 3,
  unitPrice: 15.0,
  discountPercentage: 10.0,
  total: 40.5,
};

const BEST_BUY_LINE_1 = {
  purchase: PurchaseMother.bestBuyInv2,
  book: BookMother.romeoAndJuliet,
  quantity: 1,
  unitPrice: 20.0,
  discountPercentage: 0.0,
  total: 20.0,
};

type PurchaseLineFixture = typeof AMAZON_LINE_1;

export class PurchaseLineMother extends BaseMother {
  static amazonLine1(
    this: void,
    overrides?: Partial<PurchaseLineValues>,
  ): PurchaseLine {
    return PurchaseLineMother.create(AMAZON_LINE_1, overrides);
  }

  static amazonLine2(
    this: void,
    overrides?: Partial<PurchaseLineValues>,
  ): PurchaseLine {
    return PurchaseLineMother.create(AMAZON_LINE_2, overrides);
  }

  static bestBuyLine1(
    this: void,
    overrides?: Partial<PurchaseLineValues>,
  ): PurchaseLine {
    return PurchaseLineMother.create(BEST_BUY_LINE_1, overrides);
  }

  protected static create(
    values: PurchaseLineFixture,
    overrides?: Partial<PurchaseLineValues>,
  ): PurchaseLine {
    const fields: PurchaseLineValues = PurchaseLineMother.merge(
      values,
      overrides,
    );

    return PurchaseLine.create(
      fields.purchase,
      fields.book,
      fields.quantity,
      fields.unitPrice,
      fields.discountPercentage,
      fields.total,
    );
  }
}
