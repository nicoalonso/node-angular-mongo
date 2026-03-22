import { SaleInvoice } from '@/Domain/Sale/sale-invoice';
import { InvalidSaleDateError } from '@/Domain/Sale/Exception/invalid-sale-date.error';

describe('SaleInvoice', () => {
  it('should fail when invalid date', () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);

    expect(() => {
      SaleInvoice.create(date, 100, 10, 10, 110);
    }).toThrow(InvalidSaleDateError);
  });

  it('should run when create', () => {
    const invoice = SaleInvoice.create(new Date(), 100, 10, 10, 110);

    expect(invoice.getAmount()).toBe(100);
    expect(invoice.getTaxPercentage()).toBe(10);
    expect(invoice.getTaxes()).toBe(10);
    expect(invoice.getTotal()).toBe(110);
  });
});
