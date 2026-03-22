import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  ProviderCreateInput,
  ProviderCreatePayload,
} from '@/Application/Provider/Creator/provider-create.payload';
import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderCreate } from '@/Application/Provider/Creator/provider-create';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { Ref } from '../../../../test/Fixtures/ref';
import { ProviderAlreadyExistsError } from '@/Domain/Provider/Exception/provider-already-exists.error';

describe('ProviderCreate', () => {
  let loader: FixturePayload<ProviderCreateInput>;
  let repoProvider: ProviderRepositoryStub;
  let creator: ProviderCreate;
  let payload: ProviderCreatePayload;

  beforeEach(() => {
    loader = new FixturePayload<ProviderCreateInput>();
    repoProvider = new ProviderRepositoryStub();
    const repoUser = new UserRepositoryStub();
    creator = new ProviderCreate(repoProvider, repoUser);

    const data = loader.load('provider');
    payload = new ProviderCreatePayload(data);
  });

  it('should fail when already exists', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(ProviderAlreadyExistsError);
  });

  it('should run when create', async () => {
    const provider = await creator.dispatch(payload);

    expect(provider.getName()).toBe(payload.getName());
    expect(repoProvider.stored).not.toBeNull();
  });
});
