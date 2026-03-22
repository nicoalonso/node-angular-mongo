import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { BookUpdate } from '@/Application/Book/Updater/book-update';
import { BookUpdateInput } from '@/Application/Book/Updater/book-update.payload';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { BookUpdateController } from '@/Infrastructure/Controller/V1/Book/book-update.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('BookUpdateController', () => {
  let repoBook: BookRepositoryStub;
  let repoAuthor: AuthorRepositoryStub;
  let repoEditorial: EditorialRepositoryStub;
  let controller: BookUpdateController;
  let payload: BookUpdateInput;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    repoAuthor = new AuthorRepositoryStub();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const updater = new BookUpdate(
      repoBook,
      repoAuthor,
      repoEditorial,
      repoUser,
    );
    controller = new BookUpdateController(updater);

    const loader = new FixturePayload<BookUpdateInput>();
    payload = loader.load('book-create');
  });

  it('should fail when not found', async () => {
    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when author not found', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);

    const promise = controller.update('1235656', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when bad request', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);
    payload.detail.publishedAt = 'invalid-date';

    const promise = controller.update('1235656', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when bad request', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoBook.error('server error');
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    const promise = controller.update('1235656', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when modify', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoAuthor.put(Ref.AuthorShakespeare);
    repoEditorial.put(Ref.EditorialAnaya);

    await controller.update('1235656', payload);

    expect(repoBook.stored).not.toBeNull();
  });
});
