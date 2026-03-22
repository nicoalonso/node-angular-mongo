import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  ProviderUpdateInput,
  ProviderUpdatePayload,
} from '@/Application/Provider/Updater/provider-update.payload';
import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderUpdate } from '@/Application/Provider/Updater/provider-update';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('ProviderUpdate', () => {
  let loader: FixturePayload<ProviderUpdateInput>;
  let repoProvider: ProviderRepositoryStub;
  let updater: ProviderUpdate;
  let payload: ProviderUpdatePayload;

  beforeEach(() => {
    loader = new FixturePayload<ProviderUpdateInput>();
    repoProvider = new ProviderRepositoryStub();
    const repoUser = new UserRepositoryStub();
    updater = new ProviderUpdate(repoProvider, repoUser);

    const data = loader.load('provider');
    payload = new ProviderUpdatePayload(data);
  });

  it('should fail when not found', async () => {
    const promise = updater.dispatch('non-existing-id', payload);

    await expect(promise).rejects.toThrow(ProviderNotFoundError);
  });

  it('should run when updated', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    const provider = await updater.dispatch('23546546', payload);

    expect(provider.getName()).toBe(payload.getName());
    expect(repoProvider.stored).not.toBeNull();
  });
});
