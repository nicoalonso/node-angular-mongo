import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { EditorialDelete } from '@/Application/Editorial/Eraser/editorial-delete';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { EditorialBookAssociatedError } from '@/Application/Editorial/Eraser/editorial-book-associated.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('EditorialDelete', () => {
  let repoEditorial: EditorialRepositoryStub;
  let repoBook: BookRepositoryStub;
  let eraser: EditorialDelete;

  beforeEach(() => {
    repoEditorial = new EditorialRepositoryStub();
    repoBook = new BookRepositoryStub();
    eraser = new EditorialDelete(repoEditorial, repoBook);
  });

  it('should fail when not found', async () => {
    const promise = eraser.dispatch('invalid-id');

    await expect(promise).rejects.toThrow(EditorialNotFoundError);
  });

  it('should fail when has book related', async () => {
    repoEditorial.put(Ref.EditorialAnaya);
    repoBook.attach(Ref.BookRomeoAndJuliet);

    const promise = eraser.dispatch('23546546');

    await expect(promise).rejects.toThrow(EditorialBookAssociatedError);
  });

  it('should run when removed', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    await eraser.dispatch('23546546');

    expect(repoEditorial.removed).not.toBeNull();
  });
});
