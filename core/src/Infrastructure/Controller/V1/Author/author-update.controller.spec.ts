import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { AuthorUpdateInput } from '@/Application/Author/Updater/author-update.payload';
import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { AuthorUpdate } from '@/Application/Author/Updater/author-update';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { AuthorUpdateController } from '@/Infrastructure/Controller/V1/Author/author-update.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('AuthorUpdateController', () => {
  let loader: FixturePayload<AuthorUpdateInput>;
  let repoAuthor: AuthorRepositoryStub;
  let controller: AuthorUpdateController;
  let payload: AuthorUpdateInput;

  beforeEach(() => {
    loader = new FixturePayload<AuthorUpdateInput>();

    repoAuthor = new AuthorRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const updater = new AuthorUpdate(repoAuthor, repoUser);
    controller = new AuthorUpdateController(updater);
  });

  it('should fail when not found', async () => {
    payload = loader.load('author');
    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);

    payload = loader.override({ name: '' }).load('author');
    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server', async () => {
    repoAuthor.error('save');

    payload = loader.load('author');
    const promise = controller.update('existing-id', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });
});
