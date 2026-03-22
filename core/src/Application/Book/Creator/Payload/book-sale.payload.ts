import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface BookSaleInput {
  saleable: boolean;
  price: number;
  discount: number;
}

export class BookSalePayload extends Payload {
  protected saleable: boolean;
  protected price: number;
  protected discount: number;

  constructor(payload: Partial<BookSaleInput>) {
    super(payload as PayloadInput);

    this.saleable = this.valet.toBool(payload.saleable)!;
    this.price = this.valet.toFloat(payload.price)!;
    this.discount = this.valet.toFloat(payload.discount)!;
  }

  isSaleable(): boolean {
    return this.saleable;
  }

  getPrice(): number {
    return this.price;
  }

  getDiscount(): number {
    return this.discount;
  }
}
