import { InvalidSaleDateError } from '@/Domain/Sale/Exception/invalid-sale-date.error';

export class SaleInvoice {
  private date: Date;
  private amount: number;
  private taxPercentage: number;
  private taxes: number;
  private total: number;

  static create(
    date: Date,
    amount: number,
    taxPercentage: number,
    taxes: number,
    total: number,
  ): SaleInvoice {
    SaleInvoice.check(date);

    const invoice = new SaleInvoice();
    invoice.date = date;
    invoice.amount = amount;
    invoice.taxPercentage = taxPercentage;
    invoice.taxes = taxes;
    invoice.total = total;

    return invoice;
  }

  private static check(date: Date): void {
    const limit = new Date();
    limit.setHours(0, 0, 0, 0);
    limit.setDate(limit.getDate() + 1);

    if (date > limit) {
      throw new InvalidSaleDateError();
    }
  }

  getDate(): Date {
    return this.date;
  }

  getAmount(): number {
    return this.amount;
  }

  getTaxPercentage(): number {
    return this.taxPercentage;
  }

  getTaxes(): number {
    return this.taxes;
  }

  getTotal(): number {
    return this.total;
  }
}
