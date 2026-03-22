import { PurchaseInvoice } from '@/Domain/Purchase/purchase-invoice';
import { InvalidPurchaseInvoiceNumberError } from '@/Domain/Purchase/Exception/invalid-purchase-invoice-number.error';

describe('PurchaseInvoice', () => {
  it('should fail when number is empty', () => {
    expect(() => {
      PurchaseInvoice.create('', 100, 21, 121);
    }).toThrow(InvalidPurchaseInvoiceNumberError);
  });

  it('should run when create', () => {
    const invoice = PurchaseInvoice.create('INV-001', 100, 21, 121);

    expect(invoice.getNumber()).toBe('INV-001');
    expect(invoice.getAmount()).toBe(100);
    expect(invoice.getTaxes()).toBe(21);
    expect(invoice.getTotal()).toBe(121);
  });
});
