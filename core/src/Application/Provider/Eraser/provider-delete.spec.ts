import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { PurchaseRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { ProviderDelete } from '@/Application/Provider/Eraser/provider-delete';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';
import { ProviderAssociatedError } from '@/Application/Provider/Eraser/provider-associated.error';

describe('ProviderDelete', () => {
  let repoProvider: ProviderRepositoryStub;
  let repoPurchase: PurchaseRepositoryStub;
  let eraser: ProviderDelete;

  beforeEach(() => {
    repoProvider = new ProviderRepositoryStub();
    repoPurchase = new PurchaseRepositoryStub(repoProvider);
    eraser = new ProviderDelete(repoProvider, repoPurchase);
  });

  it('should fail when not found', async () => {
    const promise = eraser.dispatch('invalid-id');

    await expect(promise).rejects.toThrow(ProviderNotFoundError);
  });

  it('should fail when purchase related', async () => {
    repoProvider.put(Ref.ProviderAmazon);
    repoPurchase.attach(Ref.PurchaseAmazonInv1);

    const promise = eraser.dispatch('15646546');

    await expect(promise).rejects.toThrow(ProviderAssociatedError);
  });

  it('should run when removed', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    await eraser.dispatch('15646546');

    expect(repoProvider.removed).not.toBeNull();
  });
});
