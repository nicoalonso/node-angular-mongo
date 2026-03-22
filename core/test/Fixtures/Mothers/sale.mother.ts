import { Sale } from '@/Domain/Sale/sale';
import { BaseMother } from './Base/base-mother';
import { CustomerMother } from './customer.mother';
import { SaleInvoiceMother } from './sale-invoice.mother';

interface SaleValues {
  customer: ReturnType<typeof CustomerMother.johnDoe>;
  number: string;
  invoice: ReturnType<typeof SaleInvoiceMother.johnDoeSale1>;
  createdBy: string;
}

const JOHN_DOE_SALE_1 = {
  customer: CustomerMother.johnDoe,
  number: 'F-00001',
  invoice: SaleInvoiceMother.johnDoeSale1,
  createdBy: 'test',
};

const JOHN_DOE_SALE_2 = {
  customer: CustomerMother.johnDoe,
  number: 'F-00001',
  invoice: SaleInvoiceMother.johnDoeSale2,
  createdBy: 'test',
};

type SaleFixture = typeof JOHN_DOE_SALE_1;

export class SaleMother extends BaseMother {
  static johnDoeSale1(this: void, overrides?: Partial<SaleValues>): Sale {
    return SaleMother.create(JOHN_DOE_SALE_1, overrides);
  }

  static johnDoeSale2(this: void, overrides?: Partial<SaleValues>): Sale {
    return SaleMother.create(JOHN_DOE_SALE_2, overrides);
  }

  protected static create(
    values: SaleFixture,
    overrides?: Partial<SaleValues>,
  ): Sale {
    const fields: SaleValues = SaleMother.merge(values, overrides);

    return Sale.create(
      fields.customer,
      fields.number,
      fields.invoice,
      fields.createdBy,
    );
  }
}
