import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { AuthorDelete } from '@/Application/Author/Eraser/author-delete';
import { AuthorDeleteController } from '@/Infrastructure/Controller/V1/Author/author-delete.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('AuthorDeleteController', () => {
  let repoAuthor: AuthorRepositoryStub;
  let repoBook: BookRepositoryStub;
  let controller: AuthorDeleteController;

  beforeEach(() => {
    repoAuthor = new AuthorRepositoryStub();
    repoBook = new BookRepositoryStub();
    const eraser = new AuthorDelete(repoAuthor, repoBook);
    controller = new AuthorDeleteController(eraser);
  });

  it('should fail when not found', async () => {
    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoBook.attachAll();

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal error', async () => {
    repoAuthor.error('error');

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when delete', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);

    await controller.delete('invalid-id');

    expect(repoAuthor.removed).not.toBeNull();
  });
});
