import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface PurchaseInvoiceInput {
  number: string;
  amount: number;
  taxes: number;
  total: number;
}

export class PurchaseInvoicePayload extends Payload {
  protected number: string;
  protected amount: number;
  protected taxes: number;
  protected total: number;

  constructor(payload: Partial<PurchaseInvoiceInput>) {
    super(payload as PayloadInput);

    this.number = this.valet.toString(payload.number)!;
    this.amount = this.valet.toFloat(payload.amount)!;
    this.taxes = this.valet.toFloat(payload.taxes)!;
    this.total = this.valet.toFloat(payload.total)!;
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
