import { Provider } from '@/Domain/Provider/provider';
import { PurchaseInvoice } from '@/Domain/Purchase/purchase-invoice';
import { ProviderMother } from '../../../test/Fixtures/Mothers/provider.mother';
import { PurchaseInvoiceMother } from '../../../test/Fixtures/Mothers/purchase-invoice.mother';
import { Purchase } from '@/Domain/Purchase/purchase';
import { InvalidPurchaseDateError } from '@/Domain/Purchase/Exception/invalid-purchase-date.error';

describe('Purchase', () => {
  let provider: Provider;
  let invoice: PurchaseInvoice;

  beforeEach(() => {
    provider = ProviderMother.bestBuy();
    invoice = PurchaseInvoiceMother.invoice2();
  });

  it('should fail when purchasedAt is in the future', () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);

    expect(() => {
      Purchase.create(provider, date, invoice, 'user-id-1');
    }).toThrow(InvalidPurchaseDateError);
  });

  it('should run when create', () => {
    const purchase = Purchase.create(
      provider,
      new Date('2026-03-05'),
      invoice,
      'user-id-1',
    );

    expect(purchase.getProvider()).toEqual(provider.getDescriptor());
    expect(purchase.getPurchasedAt()).toEqual(new Date('2026-03-05'));
    expect(purchase.getInvoice()).toEqual(invoice);
  });

  it('should run when modify', () => {
    const purchase = Purchase.create(
      provider,
      new Date('2026-03-05'),
      invoice,
      'user-id-1',
    );

    const newProvider = ProviderMother.amazon();
    const newInvoice = PurchaseInvoiceMother.invoice1();

    purchase.modify(
      newProvider,
      new Date('2026-03-06'),
      newInvoice,
      'user-id-2',
    );

    expect(purchase.getProvider()).toEqual(newProvider.getDescriptor());
    expect(purchase.getPurchasedAt()).toEqual(new Date('2026-03-06'));
    expect(purchase.getInvoice()).toEqual(newInvoice);
  });
});
