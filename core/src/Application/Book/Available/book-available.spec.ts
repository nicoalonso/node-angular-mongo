import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { BookAvailable } from '@/Application/Book/Available/book-available';
import { BookInspectFactory } from '@/Domain/Services/BookInspector/book-inspect-factory';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BookAvailable', () => {
  let repoBook: BookRepositoryStub;
  let available: BookAvailable;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    const repoBorrowLine = new BorrowLineRepositoryStub(undefined, repoBook);
    const factory = new BookInspectFactory(repoBorrowLine);
    available = new BookAvailable(repoBook, factory);
  });

  it('should fail when not found', async () => {
    const promise = available.dispatch('invalid-id', true);

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should run when available', async () => {
    const book = repoBook.put(Ref.BookDonQuijote);
    book?.changeStock(10);

    const result = await available.dispatch('156456', true);

    expect(result).toBeTruthy();
  });
});
