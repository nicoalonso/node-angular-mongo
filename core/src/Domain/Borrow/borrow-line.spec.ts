import { Borrow } from '@/Domain/Borrow/borrow';
import { Book } from '@/Domain/Book/book';
import { BorrowMother } from '../../../test/Fixtures/Mothers/borrow.mother';
import { BookMother } from '../../../test/Fixtures/Mothers/book.mother';
import { BorrowLine } from '@/Domain/Borrow/borrow-line';

describe('BorrowLine', () => {
  let borrow: Borrow;
  let book: Book;

  beforeEach(() => {
    borrow = BorrowMother.johnDoe();
    book = BookMother.romeoAndJuliet();
  });

  it('should run when create', () => {
    const line = BorrowLine.create(borrow, book);

    expect(line.getBorrow()).toEqual(borrow);
    expect(line.getBook()).toEqual(book.getDescriptor());
    expect(line.isReturned()).toBeFalsy();
    expect(line.getReturnedDate()).toBeNull();
    expect(line.hasPenalty()).toBeFalsy();
    expect(line.getPenaltyAmount()).toBe(0);
  });

  it('should run when checkIn', () => {
    const line = BorrowLine.create(borrow, book);

    line.checkIn();

    expect(line.isReturned()).toBeTruthy();
    expect(line.getReturnedDate()).toBeInstanceOf(Date);
  });

  it('should run when penalize', () => {
    const line = BorrowLine.create(borrow, book);

    line.penalize(5);

    expect(line.hasPenalty()).toBeTruthy();
    expect(line.getPenaltyAmount()).toBe(5);
  });
});
