import { Identity } from '@/Domain/Identity/identity';
import { Sale } from '@/Domain/Sale/sale';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { Book } from '@/Domain/Book/book';
import { Collection } from '@/Domain/Identity/collection';

export class SaleLine extends Identity {
  private sale: Sale;
  private book: BookDescriptor;
  private quantity: number;
  private price: number;
  private discount: number;
  private total: number;

  constructor() {
    super();

    this.sale = new Sale();
    this.book = new BookDescriptor();
  }

  static create(
    sale: Sale,
    book: Book,
    quantity: number,
    price: number,
    discount: number,
    total: number,
  ): SaleLine {
    const line = new SaleLine();
    line.initialize();

    line.sale = sale;
    line.book = book.getDescriptor();
    line.quantity = quantity;
    line.price = price;
    line.discount = discount;
    line.total = total;

    return line;
  }

  modify(
    book: Book,
    quantity: number,
    price: number,
    discount: number,
    total: number,
  ) {
    this.book = book.getDescriptor();
    this.quantity = quantity;
    this.price = price;
    this.discount = discount;
    this.total = total;
  }

  getSale(): Sale {
    return this.sale;
  }

  getBook(): BookDescriptor {
    return this.book;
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

export type SaleLineCollection = Collection<SaleLine>;
