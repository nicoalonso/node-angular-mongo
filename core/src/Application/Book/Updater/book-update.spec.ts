import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { BookUpdate } from '@/Application/Book/Updater/book-update';
import {
  BookUpdateInput,
  BookUpdatePayload,
} from '@/Application/Book/Updater/book-update.payload';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BookUpdate', () => {
  let repoBook: BookRepositoryStub;
  let repoAuthor: AuthorRepositoryStub;
  let repoEditorial: EditorialRepositoryStub;
  let updater: BookUpdate;
  let payload: BookUpdatePayload;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    repoAuthor = new AuthorRepositoryStub();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    updater = new BookUpdate(repoBook, repoAuthor, repoEditorial, repoUser);

    const loader = new FixturePayload<BookUpdateInput>();
    const data = loader.load('book-create');
    payload = new BookUpdatePayload(data);
  });

  it('should fail when not found', async () => {
    const promise = updater.dispatch('invalid-id', payload);

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should run when update', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    const book = await updater.dispatch('123156456', payload);

    expect(book.getTitle()).toBe(payload.getTitle());
    expect(repoBook.stored).not.toBeNull();
  });
});
