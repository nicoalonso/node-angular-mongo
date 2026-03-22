import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface SaleInvoiceInput {
  date: string;
  amount: number;
  taxPercentage: number;
  taxes: number;
  total: number;
}

export class SaleInvoicePayload extends Payload {
  protected date: Date | null;
  protected amount: number;
  protected taxPercentage: number;
  protected taxes: number;
  protected total: number;

  constructor(payload: Partial<SaleInvoiceInput>) {
    super(payload as PayloadInput);

    this.date = this.valet.toDate(payload.date);
    this.amount = this.valet.toFloat(payload.amount)!;
    this.taxPercentage = this.valet.toFloat(payload.taxPercentage)!;
    this.taxes = this.valet.toFloat(payload.taxes)!;
    this.total = this.valet.toFloat(payload.total)!;
  }

  getDate(): Date | null {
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
