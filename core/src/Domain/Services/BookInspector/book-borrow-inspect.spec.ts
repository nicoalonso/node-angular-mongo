import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookBorrowInspect } from '@/Domain/Services/BookInspector/book-borrow-inspect';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BookBorrowInspect', () => {
  let repoBorrowLine: BorrowLineRepositoryStub;
  let inspector: BookBorrowInspect;

  beforeEach(() => {
    repoBorrowLine = new BorrowLineRepositoryStub();
    inspector = new BookBorrowInspect(repoBorrowLine);
  });

  it('should false when not stock', async () => {
    const book = BookMother.romeoAndJuliet();

    const result = await inspector.available(book);

    expect(result).toBeFalsy();
  });

  it('should true when has stock not active borrows', async () => {
    const book = BookMother.romeoAndJuliet();
    book.changeStock(3);

    const result = await inspector.available(book);

    expect(result).toBeTruthy();
  });

  it('should true when has stock and active borrows', async () => {
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);

    const book = BookMother.romeoAndJuliet();
    book.changeStock(3);

    const result = await inspector.available(book);

    expect(result).toBeTruthy();
  });

  it('should false when has stock is equals to active borrows', async () => {
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);
    repoBorrowLine.attach(Ref.BorrowLineJohnRomeoAndJuliet);

    const book = BookMother.romeoAndJuliet();
    book.changeStock(2);

    const result = await inspector.available(book);

    expect(result).toBeFalsy();
  });
});
