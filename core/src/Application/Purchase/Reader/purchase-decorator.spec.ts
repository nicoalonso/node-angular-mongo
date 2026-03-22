import { PurchaseMother } from '../../../../test/Fixtures/Mothers/purchase.mother';
import { PurchaseLineMother } from '../../../../test/Fixtures/Mothers/purchase-line.mother';
import { Collection } from '@/Domain/Identity/collection';
import { PurchaseLine } from '@/Domain/Purchase/purchase-line';
import { PurchaseDecoratorBuilder } from '@/Application/Purchase/Reader/purchase-decorator';

describe('PurchaseDecorator', () => {
  it('should run when build', () => {
    const purchase = PurchaseMother.bestBuyInv2();
    const line = PurchaseLineMother.bestBuyLine1();
    const lines = new Collection<PurchaseLine>([line]);

    const decorator = PurchaseDecoratorBuilder.make(purchase, lines);

    expect(decorator.getProvider().getId()).toBe(
      purchase.getProvider().getId(),
    );
    expect(decorator.getLines().count()).toBeGreaterThanOrEqual(1);
  });
});
