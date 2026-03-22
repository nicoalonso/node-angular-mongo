import { Ref } from '../../../../test/Fixtures/ref';
import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderRead } from '@/Application/Provider/Reader/provider-read';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';

describe('ProviderRead', () => {
  let repoProvider: ProviderRepositoryStub;
  let reader: ProviderRead;

  beforeEach(() => {
    repoProvider = new ProviderRepositoryStub();
    reader = new ProviderRead(repoProvider);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(ProviderNotFoundError);
  });

  it('should run', async () => {
    const provider = repoProvider.put(Ref.ProviderAmazon);

    const item = await reader.dispatch('provider-id-1');

    expect(item).toEqual(provider);
  });
});
