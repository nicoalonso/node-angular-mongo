import { Identity } from '@/Domain/Identity/identity';
import { Borrow } from '@/Domain/Borrow/borrow';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { Book } from '@/Domain/Book/book';
import { Collection } from '@/Domain/Identity/collection';

export class BorrowLine extends Identity {
  private borrow: Borrow;
  private book: BookDescriptor;
  private returned: boolean;
  private returnedDate: Date | null;
  private penalty: boolean;
  private penaltyAmount: number;

  constructor() {
    super();

    this.borrow = new Borrow();
    this.book = new BookDescriptor();
  }

  static create(borrow: Borrow, book: Book): BorrowLine {
    const borrowLine = new BorrowLine();
    borrowLine.initialize();

    borrowLine.borrow = borrow;
    borrowLine.book = book.getDescriptor();
    borrowLine.returned = false;
    borrowLine.returnedDate = null;
    borrowLine.penalty = false;
    borrowLine.penaltyAmount = 0;

    return borrowLine;
  }

  checkIn(): void {
    this.returned = true;
    this.returnedDate = new Date();
  }

  penalize(amount: number): void {
    this.penalty = true;
    this.penaltyAmount = amount;
  }

  getBorrow(): Borrow {
    return this.borrow;
  }

  getBook(): BookDescriptor {
    return this.book;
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

export type BorrowLineCollection = Collection<BorrowLine>;
