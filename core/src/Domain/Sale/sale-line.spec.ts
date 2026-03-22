import { Sale } from '@/Domain/Sale/sale';
import { Book } from '@/Domain/Book/book';
import { SaleMother } from '../../../test/Fixtures/Mothers/sale.mother';
import { BookMother } from '../../../test/Fixtures/Mothers/book.mother';
import { SaleLine } from '@/Domain/Sale/sale-line';

describe('SaleLine', () => {
  let sale: Sale;
  let book: Book;

  beforeEach(() => {
    sale = SaleMother.johnDoeSale1();
    book = BookMother.donQuijote();
  });

  it('should create', () => {
    const line = SaleLine.create(sale, book, 2, 10.0, 0.0, 20.0);

    expect(line.getSale()).toEqual(sale);
    expect(line.getBook()).toEqual(book.getDescriptor());
    expect(line.getQuantity()).toBe(2);
    expect(line.getPrice()).toBe(10.0);
    expect(line.getDiscount()).toBe(0.0);
    expect(line.getTotal()).toBe(20.0);
  });

  it('should run when modify', () => {
    const line = SaleLine.create(sale, book, 2, 10.0, 0.0, 20.0);

    const newBook = BookMother.romeoAndJuliet();

    line.modify(newBook, 3, 12.0, 5.0, 31.35);

    expect(line.getBook()).toEqual(newBook.getDescriptor());
    expect(line.getQuantity()).toBe(3);
    expect(line.getPrice()).toBe(12.0);
    expect(line.getDiscount()).toBe(5.0);
    expect(line.getTotal()).toBe(31.35);
  });
});
