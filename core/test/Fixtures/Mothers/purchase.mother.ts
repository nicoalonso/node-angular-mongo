import { BaseMother } from './Base/base-mother';
import { ProviderMother } from './provider.mother';
import { MotherMapping } from './Base/mother-mapping';
import { PurchaseInvoiceMother } from './purchase-invoice.mother';
import { Purchase } from '@/Domain/Purchase/purchase';

interface PurchaseValues {
  provider: ReturnType<typeof ProviderMother.amazon>;
  purchasedAt: Date;
  invoice: ReturnType<typeof PurchaseInvoiceMother.invoice1>;
  createdBy: string;
}

const AMAZON_INV_1 = {
  provider: ProviderMother.amazon,
  purchasedAt: ['2026-03-02', MotherMapping.DATE],
  invoice: PurchaseInvoiceMother.invoice1,
  createdBy: 'test',
};

const BEST_BUY_INV_2 = {
  provider: ProviderMother.bestBuy,
  purchasedAt: ['2026-03-02', MotherMapping.DATE],
  invoice: PurchaseInvoiceMother.invoice2,
  createdBy: 'test',
};

type PurchaseFixture = typeof AMAZON_INV_1;

export class PurchaseMother extends BaseMother {
  static amazonInv1(this: void, overrides?: Partial<PurchaseValues>): Purchase {
    return PurchaseMother.create(AMAZON_INV_1, overrides);
  }

  static bestBuyInv2(
    this: void,
    overrides?: Partial<PurchaseValues>,
  ): Purchase {
    return PurchaseMother.create(BEST_BUY_INV_2, overrides);
  }

  protected static create(
    values: PurchaseFixture,
    overrides?: Partial<PurchaseValues>,
  ): Purchase {
    const fields: PurchaseValues = PurchaseMother.merge(values, overrides);

    return Purchase.create(
      fields.provider,
      fields.purchasedAt,
      fields.invoice,
      fields.createdBy,
    );
  }
}
