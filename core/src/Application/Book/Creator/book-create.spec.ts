import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { BookCreate } from '@/Application/Book/Creator/book-create';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { Ref } from '../../../../test/Fixtures/ref';
import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  BookCreateInput,
  BookCreatePayload,
} from '@/Application/Book/Creator/book-create.payload';
import { BookAlreadyExistsError } from '@/Domain/Book/Exception/book-already-exists.error';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { InvalidPublishedDateError } from '@/Domain/Book/Exception/invalid-published-date.error';

describe('BookCreate', () => {
  let loader: FixturePayload<BookCreateInput>;
  let repoBook: BookRepositoryStub;
  let repoAuthor: AuthorRepositoryStub;
  let repoEditorial: EditorialRepositoryStub;
  let creator: BookCreate;

  beforeEach(() => {
    loader = new FixturePayload<BookCreateInput>();
    repoBook = new BookRepositoryStub();
    repoAuthor = new AuthorRepositoryStub();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    creator = new BookCreate(repoBook, repoAuthor, repoEditorial, repoUser);
  });

  it('should fail when already exists', async () => {
    repoBook.put(Ref.BookDonQuijote);

    const data = loader.load('book-create');
    const payload = new BookCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(BookAlreadyExistsError);
  });

  it('should fail when author not exists', async () => {
    const data = loader.load('book-create');
    const payload = new BookCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(AuthorNotFoundError);
  });

  it('should fail when editorial not found', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);

    const data = loader.load('book-create');
    const payload = new BookCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(EditorialNotFoundError);
  });

  it('should fail when invalid published at', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    const data = loader
      .override({
        detail: {
          edition: '1st',
          isbn: '978-3-16-148410-0',
          language: 'Spanish',
          publishedAt: 'invalid-date',
          pages: 300,
        },
      })
      .load('book-create');
    const payload = new BookCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(InvalidPublishedDateError);
  });

  it('should run when create', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    const data = loader.load('book-create');
    const payload = new BookCreatePayload(data);

    const book = await creator.dispatch(payload);

    expect(book.getTitle()).toEqual(payload.getTitle());
    expect(repoBook.stored).not.toBeNull();
  });
});
