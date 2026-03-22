import { BaseMother } from './Base/base-mother';
import { PurchaseInvoice } from '@/Domain/Purchase/purchase-invoice';

interface PurchaseInvoiceValues {
  number: string;
  amount: number;
  taxes: number;
  total: number;
}

const INVOICE_1 = {
  number: 'INV-001',
  amount: 100.0,
  taxes: 20.0,
  total: 120.0,
};

const INVOICE_2 = {
  number: 'INV-002',
  amount: 135.0,
  taxes: 45.0,
  total: 180.0,
};

type PurchaseInvoiceFixture = typeof INVOICE_1;

export class PurchaseInvoiceMother extends BaseMother {
  static invoice1(
    this: void,
    overrides?: Partial<PurchaseInvoiceValues>,
  ): PurchaseInvoice {
    return PurchaseInvoiceMother.create(INVOICE_1, overrides);
  }

  static invoice2(
    this: void,
    overrides?: Partial<PurchaseInvoiceValues>,
  ): PurchaseInvoice {
    return PurchaseInvoiceMother.create(INVOICE_2, overrides);
  }

  protected static create(
    values: PurchaseInvoiceFixture,
    overrides?: Partial<PurchaseInvoiceValues>,
  ): PurchaseInvoice {
    const fields: PurchaseInvoiceValues = PurchaseInvoiceMother.merge(
      values,
      overrides,
    );

    return PurchaseInvoice.create(
      fields.number,
      fields.amount,
      fields.taxes,
      fields.total,
    );
  }
}
