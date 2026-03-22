import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookSaleInspect } from '@/Domain/Services/BookInspector/book-sale-inspect';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BookSaleInspect', () => {
  let repoBorrowLine: BorrowLineRepositoryStub;
  let inspector: BookSaleInspect;

  beforeEach(() => {
    repoBorrowLine = new BorrowLineRepositoryStub();
    inspector = new BookSaleInspect(repoBorrowLine);
  });

  it('should false when not stock', async () => {
    const book = BookMother.romeoAndJuliet();

    const result = await inspector.available(book);

    expect(result).toBeFalsy();
  });

  it('should true when has stock not active borrows', async () => {
    const book = BookMother.romeoAndJuliet();
    book.changeStock(4);

    const result = await inspector.available(book);

    expect(result).toBeTruthy();
  });

  it('should true when has stock and active borrows', async () => {
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);

    const book = BookMother.romeoAndJuliet();
    book.changeStock(4);

    const result = await inspector.available(book);

    expect(result).toBeTruthy();
  });

  it('should false when the stock is not enough', async () => {
    const book = BookMother.romeoAndJuliet();
    book.changeStock(2);

    const result = await inspector.available(book);

    expect(result).toBeFalsy();
  });

  it('should false when the stock is not enough with has borrows', async () => {
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);
    repoBorrowLine.attach(Ref.BorrowLineJohnRomeoAndJuliet);

    const book = BookMother.romeoAndJuliet();
    book.changeStock(4);

    const result = await inspector.available(book);

    expect(result).toBeFalsy();
  });
});
