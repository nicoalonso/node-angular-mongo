import { SaleMother } from '../../../../test/Fixtures/Mothers/sale.mother';
import { SaleLineMother } from '../../../../test/Fixtures/Mothers/sale-line.mother';
import { Collection } from '@/Domain/Identity/collection';
import { SaleLine } from '@/Domain/Sale/sale-line';
import { SaleDecoratorBuilder } from '@/Application/Sale/Reader/sale-decorator';

describe('SaleDecorator', () => {
  it('should run when build', () => {
    const sale = SaleMother.johnDoeSale1();
    const line = SaleLineMother.johnSale1Line1();
    const lines = new Collection<SaleLine>([line]);

    const decorator = SaleDecoratorBuilder.make(sale, lines);

    expect(decorator.getId()).toBe(sale.getId());
    expect(decorator.getLines().count()).toBeGreaterThanOrEqual(1);
  });
});
