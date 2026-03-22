import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { AuthorRead } from '@/Application/Author/Reader/author-read';
import { AuthorReadController } from '@/Infrastructure/Controller/V1/Author/author-read.controller';
import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { AuthorViewData } from '@/Presentation/V1/Author/author-read.view';

describe('AuthorReadController', () => {
  let repoAuthor: AuthorRepositoryStub;
  let controller: AuthorReadController;

  beforeEach(() => {
    repoAuthor = new AuthorRepositoryStub();
    const reader = new AuthorRead(repoAuthor);
    controller = new AuthorReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.getAuthor('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoAuthor.error('Database error');

    const promise = controller.getAuthor('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const author = repoAuthor.put(Ref.AuthorCervantes);

    const view = await controller.getAuthor('author-id-1');

    expect((view.data as AuthorViewData).name).toEqual(author?.getName());
  });
});
