import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { AuthorCreateInput } from '@/Application/Author/Creator/author-create.payload';
import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { AuthorCreate } from '@/Application/Author/Creator/author-create';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { AuthorCreateController } from '@/Infrastructure/Controller/V1/Author/author-create.controller';
import { Ref } from '../../../../../test/Fixtures/ref';
import { AuthorViewData } from '@/Presentation/V1/Author/author-read.view';

describe('AuthorCreateController', () => {
  let loader: FixturePayload<AuthorCreateInput>;
  let repoAuthor: AuthorRepositoryStub;
  let controller: AuthorCreateController;
  let payload: AuthorCreateInput;

  beforeEach(() => {
    loader = new FixturePayload<AuthorCreateInput>();

    repoAuthor = new AuthorRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const creator = new AuthorCreate(repoAuthor, repoUser);
    controller = new AuthorCreateController(creator);

    payload = loader.load('author');
  });

  it('should fail when bad request', async () => {
    repoAuthor.put(Ref.AuthorCervantes);

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server', async () => {
    repoAuthor.error('test');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    const view = await controller.create(payload);

    expect(repoAuthor.stored).not.toBeNull();
    expect((view.data as AuthorViewData).name).toBe('William Shakespeare');
  });
});
