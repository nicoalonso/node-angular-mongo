import { InvalidPurchaseInvoiceNumberError } from '@/Domain/Purchase/Exception/invalid-purchase-invoice-number.error';

export class PurchaseInvoice {
  private number: string;
  private amount: number;
  private taxes: number;
  private total: number;

  static create(
    number: string,
    amount: number,
    taxes: number,
    total: number,
  ): PurchaseInvoice {
    PurchaseInvoice.check(number);

    const invoice = new PurchaseInvoice();
    invoice.number = number;
    invoice.amount = amount;
    invoice.taxes = taxes;
    invoice.total = total;

    return invoice;
  }

  private static check(number: string): void {
    if (!number || number.trim() === '') {
      throw new InvalidPurchaseInvoiceNumberError();
    }
  }

  getNumber(): string {
    return this.number;
  }

  getAmount(): number {
    return this.amount;
  }

  getTaxes(): number {
    return this.taxes;
  }

  getTotal(): number {
    return this.total;
  }
}
