import { BookInspectFactory } from '@/Domain/Services/BookInspector/book-inspect-factory';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookSaleInspect } from '@/Domain/Services/BookInspector/book-sale-inspect';
import { BookBorrowInspect } from '@/Domain/Services/BookInspector/book-borrow-inspect';

describe('BookInspectFactory', () => {
  let factory: BookInspectFactory;

  beforeEach(() => {
    const repoBorrowLine = new BorrowLineRepositoryStub();
    factory = new BookInspectFactory(repoBorrowLine);
  });

  it('should create BookSaleInspect', () => {
    const inspector = factory.create(true);

    expect(inspector).toBeInstanceOf(BookSaleInspect);
  });

  it('should create BookBorrowInspect', () => {
    const inspector = factory.create(false);

    expect(inspector).toBeInstanceOf(BookBorrowInspect);
  });
});
