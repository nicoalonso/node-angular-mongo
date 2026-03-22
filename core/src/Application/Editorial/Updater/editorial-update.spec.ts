import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  EditorialUpdateInput,
  EditorialUpdatePayload,
} from '@/Application/Editorial/Updater/editorial-update.payload';
import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialUpdate } from '@/Application/Editorial/Updater/editorial-update';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('EditorialUpdate', () => {
  let loader: FixturePayload<EditorialUpdateInput>;
  let repoEditorial: EditorialRepositoryStub;
  let updater: EditorialUpdate;
  let payload: EditorialUpdatePayload;

  beforeEach(() => {
    loader = new FixturePayload<EditorialUpdateInput>();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    updater = new EditorialUpdate(repoEditorial, repoUser);

    const data = loader.load('editorial');
    payload = new EditorialUpdatePayload(data);
  });

  it('should fail when not found', async () => {
    const promise = updater.dispatch('invalid-id', payload);

    await expect(promise).rejects.toThrow(EditorialNotFoundError);
  });

  it('should run when modify', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    const editorial = await updater.dispatch('23546546', payload);

    expect(editorial.getName()).toBe(payload.getName());
    expect(repoEditorial.stored).not.toBeNull();
  });
});
