import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { AuthorDelete } from '@/Application/Author/Eraser/author-delete';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { AuthorBookAssociatedError } from '@/Application/Author/Eraser/author-book-associated.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('AuthorDelete', () => {
  let repoAuthor: AuthorRepositoryStub;
  let repoBook: BookRepositoryStub;
  let eraser: AuthorDelete;

  beforeEach(() => {
    repoAuthor = new AuthorRepositoryStub();
    repoBook = new BookRepositoryStub();
    eraser = new AuthorDelete(repoAuthor, repoBook);
  });

  it('should fail when not found', async () => {
    const promise = eraser.dispatch('invalid-id');

    await expect(promise).rejects.toThrow(AuthorNotFoundError);
  });

  it('should fail when related books', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);
    repoBook.attachAll();

    const promise = eraser.dispatch('invalid-id');

    await expect(promise).rejects.toThrow(AuthorBookAssociatedError);
  });

  it('should run when delete', async () => {
    repoAuthor.put(Ref.AuthorShakespeare);

    await eraser.dispatch('invalid-id');

    expect(repoAuthor.removed).not.toBeNull();
  });
});
