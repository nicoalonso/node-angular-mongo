import { Ref } from '../../../../test/Fixtures/ref';
import { PurchaseRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseRead } from '@/Application/Purchase/Reader/purchase-read';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';

describe('PurchaseRead', () => {
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let reader: PurchaseRead;

  beforeEach(() => {
    repoPurchase = new PurchaseRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub(repoPurchase);
    reader = new PurchaseRead(repoPurchase, repoPurchaseLine);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(PurchaseNotFoundError);
  });

  it('should run', async () => {
    const purchase = repoPurchase.put(Ref.PurchaseAmazonInv1);

    const item = await reader.dispatch('purchase-id-1');

    expect(item).toEqual(purchase);
  });
});
