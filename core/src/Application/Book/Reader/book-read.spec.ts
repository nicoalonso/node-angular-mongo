import { Ref } from '../../../../test/Fixtures/ref';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { BookRead } from '@/Application/Book/Reader/book-read';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';

describe('BookRead', () => {
  let repoBook: BookRepositoryStub;
  let reader: BookRead;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    reader = new BookRead(repoBook);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should run', async () => {
    const book = repoBook.put(Ref.BookDonQuijote);

    const item = await reader.dispatch('book-id-1');

    expect(item).toEqual(book);
  });
});
