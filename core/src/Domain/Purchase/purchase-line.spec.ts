import { Purchase } from '@/Domain/Purchase/purchase';
import { PurchaseMother } from '../../../test/Fixtures/Mothers/purchase.mother';
import { BookMother } from '../../../test/Fixtures/Mothers/book.mother';
import { PurchaseLine } from '@/Domain/Purchase/purchase-line';
import { Book } from '@/Domain/Book/book';

describe('PurchaseLine', () => {
  let purchase: Purchase;
  let book: Book;

  beforeEach(() => {
    purchase = PurchaseMother.amazonInv1();
    book = BookMother.romeoAndJuliet();
  });

  it('should run when create', () => {
    const line = PurchaseLine.create(purchase, book, 2, 10, 0, 20);

    expect(line.getPurchase()).toEqual(purchase);
    expect(line.getBook()).toEqual(book.getDescriptor());
    expect(line.getQuantity()).toEqual(2);
    expect(line.getUnitPrice()).toEqual(10);
    expect(line.getDiscountPercentage()).toEqual(0);
    expect(line.getTotal()).toEqual(20);
  });

  it('should run when modify', () => {
    const line = PurchaseLine.create(purchase, book, 2, 10, 0, 20);

    const newBook = BookMother.donQuijote();
    line.modify(newBook, 3, 12, 5, 34.2);

    expect(line.getBook()).toEqual(newBook.getDescriptor());
    expect(line.getQuantity()).toEqual(3);
    expect(line.getUnitPrice()).toEqual(12);
    expect(line.getDiscountPercentage()).toEqual(5);
    expect(line.getTotal()).toEqual(34.2);
  });
});
