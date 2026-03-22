import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  EditorialCreateInput,
  EditorialCreatePayload,
} from '@/Application/Editorial/Creator/editorial-create.payload';
import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialCreate } from '@/Application/Editorial/Creator/editorial-create';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { Ref } from '../../../../test/Fixtures/ref';
import { EditorialAlreadyExistsError } from '@/Domain/Editorial/Exception/editorial-already-exists.error';

describe('EditorialCreate', () => {
  let loader: FixturePayload<EditorialCreateInput>;
  let repoEditorial: EditorialRepositoryStub;
  let creator: EditorialCreate;
  let payload: EditorialCreatePayload;

  beforeEach(() => {
    loader = new FixturePayload<EditorialCreateInput>();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    creator = new EditorialCreate(repoEditorial, repoUser);

    const data = loader.load('editorial');
    payload = new EditorialCreatePayload(data);
  });

  it('should fail when already exists', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(EditorialAlreadyExistsError);
  });

  it('should run when create', async () => {
    const editorial = await creator.dispatch(payload);

    expect(editorial.getName()).toBe(payload.getName());
    expect(repoEditorial.stored).not.toBeNull();
  });
});
