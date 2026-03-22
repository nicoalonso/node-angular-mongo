import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import {
  AuthorUpdateInput,
  AuthorUpdatePayload,
} from '@/Application/Author/Updater/author-update.payload';
import { AuthorUpdate } from '@/Application/Author/Updater/author-update';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('AuthorUpdate', () => {
  let loader: FixturePayload<AuthorUpdateInput>;
  let repoAuthor: AuthorRepositoryStub;
  let updater: AuthorUpdate;
  let payload: AuthorUpdatePayload;

  beforeEach(() => {
    loader = new FixturePayload<AuthorUpdateInput>();

    repoAuthor = new AuthorRepositoryStub();
    const repoUser = new UserRepositoryStub();
    updater = new AuthorUpdate(repoAuthor, repoUser);

    const data = loader.load('author');
    payload = new AuthorUpdatePayload(data);
  });

  it('should fail when not found', async () => {
    const promise = updater.dispatch('non-existing-id', payload);

    await expect(promise).rejects.toThrow(AuthorNotFoundError);
  });

  it('should run when update', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);

    const author = await updater.dispatch('existing-id', payload);

    expect(author.getName()).toBe(payload.getName());
    expect(repoAuthor.stored).not.toBeNull();
  });
});
