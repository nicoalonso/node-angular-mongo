import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface PurchaseLineInput {
  lineId: string;
  bookId: string;
  quantity: number;
  unitPrice: number;
  discountPercentage: number;
  total: number;
}

export class PurchaseLinePayload extends Payload {
  protected lineId: string;
  protected bookId: string;
  protected quantity: number;
  protected unitPrice: number;
  protected discountPercentage: number;
  protected total: number;

  constructor(payload: Partial<PurchaseLineInput>) {
    super(payload as PayloadInput);

    this.lineId = this.valet.toString(payload.lineId)!;
    this.bookId = this.valet.toString(payload.bookId)!;
    this.quantity = this.valet.toInt(payload.quantity)!;
    this.unitPrice = this.valet.toFloat(payload.unitPrice)!;
    this.discountPercentage = this.valet.toFloat(payload.discountPercentage)!;
    this.total = this.valet.toFloat(payload.total)!;
  }

  getLineId(): string {
    return this.lineId;
  }

  getBookId(): string {
    return this.bookId;
  }

  getQuantity(): number {
    return this.quantity;
  }

  getUnitPrice(): number {
    return this.unitPrice;
  }

  getDiscountPercentage(): number {
    return this.discountPercentage;
  }

  getTotal(): number {
    return this.total;
  }
}
