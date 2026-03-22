import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { BookCreateInput } from '@/Application/Book/Creator/book-create.payload';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { BookCreate } from '@/Application/Book/Creator/book-create';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { BookCreateController } from '@/Infrastructure/Controller/V1/Book/book-create.controller';
import { Ref } from '../../../../../test/Fixtures/ref';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { BookViewData } from '@/Presentation/V1/Book/book-read.view';

describe('BookCreateController', () => {
  let loader: FixturePayload<BookCreateInput>;
  let repoBook: BookRepositoryStub;
  let repoAuthor: AuthorRepositoryStub;
  let repoEditorial: EditorialRepositoryStub;
  let controller: BookCreateController;

  beforeEach(() => {
    loader = new FixturePayload<BookCreateInput>();
    repoBook = new BookRepositoryStub();
    repoAuthor = new AuthorRepositoryStub();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const creator = new BookCreate(
      repoBook,
      repoAuthor,
      repoEditorial,
      repoUser,
    );
    controller = new BookCreateController(creator);
  });

  it('should fail when already exists', async () => {
    repoBook.put(Ref.BookDonQuijote);

    const payload = loader.load('book-create');
    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when author not exists', async () => {
    const payload = loader.load('book-create');
    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when editorial not found', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);

    const payload = loader.load('book-create');
    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when invalid published at', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    const payload = loader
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
    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);
    repoBook.error('Server error');

    const payload = loader.load('book-create');
    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    const payload = loader.load('book-create');
    const view = await controller.create(payload);

    expect((view.data as BookViewData).title).toBe('Romeo and Juliet');
    expect(repoBook.stored).not.toBeNull();
  });
});
