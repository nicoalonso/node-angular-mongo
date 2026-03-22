import { Ref } from '../../../../test/Fixtures/ref';
import { EditorialRead } from '@/Application/Editorial/Reader/editorial-read';
import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';

describe('EditorialRead', () => {
  let repoEditorial: EditorialRepositoryStub;
  let reader: EditorialRead;

  beforeEach(() => {
    repoEditorial = new EditorialRepositoryStub();
    reader = new EditorialRead(repoEditorial);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(EditorialNotFoundError);
  });

  it('should run', async () => {
    const editorial = repoEditorial.put(Ref.EditorialAnaya);

    const item = await reader.dispatch('editorial-id-1');

    expect(item).toEqual(editorial);
  });
});
