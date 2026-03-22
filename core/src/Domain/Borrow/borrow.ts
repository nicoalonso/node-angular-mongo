import { Entity } from '@/Domain/Identity/entity';
import { CustomerDescriptor } from '@/Domain/Customer/customer-descriptor';
import { Customer } from '@/Domain/Customer/customer';
import { InvalidBorrowNumberError } from '@/Domain/Borrow/Exception/invalid-borrow-number.error';
import { Collection } from '@/Domain/Identity/collection';

const INTERVAL_DUE_DATE: number = 14 * 24 * 60 * 60 * 1000; // +14 day

export class Borrow extends Entity {
  private customer: CustomerDescriptor;
  private number: string;
  private borrowDate: Date;
  private totalBooks: number;
  private dueDate: Date;
  private totalReturnedBooks: number;
  private returned: boolean;
  private returnedDate: Date | null;
  private penalty: boolean;
  private penaltyAmount: number;

  constructor() {
    super();

    this.customer = new CustomerDescriptor();
  }

  static create(
    customer: Customer,
    number: string,
    totalBooks: number,
    createdBy: string,
  ): Borrow {
    Borrow.check(number);

    const borrow = new Borrow();
    borrow.init(createdBy);

    borrow.customer = customer.getDescriptor();
    borrow.number = number;
    borrow.totalBooks = totalBooks;

    borrow.borrowDate = new Date();
    borrow.dueDate = new Date(borrow.borrowDate.getTime() + INTERVAL_DUE_DATE);
    borrow.totalReturnedBooks = 0;
    borrow.returned = false;
    borrow.returnedDate = null;
    borrow.penalty = false;
    borrow.penaltyAmount = 0;

    return borrow;
  }

  static check(number: string): void {
    if (!number || number.trim() === '') {
      throw new InvalidBorrowNumberError();
    }
  }

  modify(returnedBooks: number, updatedBy: string): void {
    this.totalReturnedBooks = returnedBooks;

    if (this.totalReturnedBooks >= this.totalBooks) {
      this.returned = true;
      this.returnedDate = new Date();
    }

    this.updated(updatedBy);
  }

  penalize(amount: number): void {
    this.penalty = true;
    this.penaltyAmount = amount;
  }

  getCustomer(): CustomerDescriptor {
    return this.customer;
  }

  getNumber(): string {
    return this.number;
  }

  getBorrowDate(): Date {
    return this.borrowDate;
  }

  getTotalBooks(): number {
    return this.totalBooks;
  }

  getDueDate(): Date {
    return this.dueDate;
  }

  getTotalReturnedBooks(): number {
    return this.totalReturnedBooks;
  }

  isReturned(): boolean {
    return this.returned;
  }

  getReturnedDate(): Date | null {
    return this.returnedDate;
  }

  hasPenalty(): boolean {
    return this.penalty;
  }

  getPenaltyAmount(): number {
    return this.penaltyAmount;
  }
}

export type BorrowCollection = Collection<Borrow>;
