import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  AuthorCreateInput,
  AuthorCreatePayload,
} from '@/Application/Author/Creator/author-create.payload';
import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { AuthorCreate } from '@/Application/Author/Creator/author-create';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { AuthorAlreadyExistsError } from '@/Domain/Author/Exception/author-already-exists.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('AuthorCreate', () => {
  let loader: FixturePayload<AuthorCreateInput>;
  let repoAuthor: AuthorRepositoryStub;
  let creator: AuthorCreate;
  let payload: AuthorCreatePayload;

  beforeEach(() => {
    loader = new FixturePayload<AuthorCreateInput>();

    repoAuthor = new AuthorRepositoryStub();
    const repoUser = new UserRepositoryStub();
    creator = new AuthorCreate(repoAuthor, repoUser);

    const data = loader.load('author');
    payload = new AuthorCreatePayload(data);
  });

  it('should fail when already exists', async () => {
    repoAuthor.put(Ref.AuthorCervantes);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(AuthorAlreadyExistsError);
  });

  it('should run when create', async () => {
    await creator.dispatch(payload);

    expect(repoAuthor.stored).not.toBeNull();
  });
});
