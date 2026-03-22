import { AuthorRead } from '@/Application/Author/Reader/author-read';
import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('AuthorRead', () => {
  let repoAuthor: AuthorRepositoryStub;
  let reader: AuthorRead;

  beforeEach(() => {
    repoAuthor = new AuthorRepositoryStub();
    reader = new AuthorRead(repoAuthor);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(AuthorNotFoundError);
  });

  it('should run', async () => {
    const author = repoAuthor.put(Ref.AuthorCervantes);

    const item = await reader.dispatch('author-id-1');

    expect(item).toEqual(author);
  });
});
