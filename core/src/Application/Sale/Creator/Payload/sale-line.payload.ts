import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface SaleLineInput {
  lineId: string;
  bookId: string;
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

export class SaleLinePayload extends Payload {
  protected lineId: string;
  protected bookId: string;
  protected quantity: number;
  protected price: number;
  protected discount: number;
  protected total: number;

  constructor(payload: Partial<SaleLineInput>) {
    super(payload as PayloadInput);

    this.lineId = this.valet.toString(payload.lineId)!;
    this.bookId = this.valet.toString(payload.bookId)!;
    this.price = this.valet.toFloat(payload.price)!;
    this.quantity = this.valet.toInt(payload.quantity)!;
    this.discount = this.valet.toFloat(payload.discount)!;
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

  getPrice(): number {
    return this.price;
  }

  getDiscount(): number {
    return this.discount;
  }

  getTotal(): number {
    return this.total;
  }
}
