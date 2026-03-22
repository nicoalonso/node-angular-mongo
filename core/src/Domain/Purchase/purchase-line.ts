import { Identity } from '@/Domain/Identity/identity';
import { Purchase } from '@/Domain/Purchase/purchase';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { Book } from '@/Domain/Book/book';
import { Collection } from '@/Domain/Identity/collection';

export class PurchaseLine extends Identity {
  private purchase: Purchase;
  private book: BookDescriptor;
  private quantity: number;
  private unitPrice: number;
  private discountPercentage: number;
  private total: number;

  constructor() {
    super();

    this.purchase = new Purchase();
    this.book = new BookDescriptor();
  }

  static create(
    purchase: Purchase,
    book: Book,
    quantity: number,
    unitPrice: number,
    discountPercentage: number,
    total: number,
  ): PurchaseLine {
    const line = new PurchaseLine();
    line.initialize();

    line.purchase = purchase;
    line.book = book.getDescriptor();
    line.quantity = quantity;
    line.unitPrice = unitPrice;
    line.discountPercentage = discountPercentage;
    line.total = total;

    return line;
  }

  modify(
    book: Book,
    quantity: number,
    unitPrice: number,
    discountPercentage: number,
    total: number,
  ): void {
    this.book = book.getDescriptor();
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.discountPercentage = discountPercentage;
    this.total = total;
  }

  getPurchase(): Purchase {
    return this.purchase;
  }

  getBook(): BookDescriptor {
    return this.book;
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

export type PurchaseLineCollection = Collection<PurchaseLine>;
