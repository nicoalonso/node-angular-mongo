import { PurchaseRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseDelete } from '@/Application/Purchase/Eraser/purchase-delete';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('PurchaseDelete', () => {
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let bus: DomainBusStub;
  let eraser: PurchaseDelete;

  beforeEach(() => {
    repoPurchase = new PurchaseRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub();
    bus = new DomainBusStub();
    eraser = new PurchaseDelete(repoPurchase, repoPurchaseLine, bus);
  });

  it('should fail when not found', async () => {
    const promise = eraser.dispatch('non-existing-id');

    await expect(promise).rejects.toThrow(PurchaseNotFoundError);
  });

  it('should run when delete', async () => {
    repoPurchase.put(Ref.PurchaseBestBuyInv2);
    repoPurchaseLine.attach(Ref.PurchaseLineBestBuyLine1);

    await eraser.dispatch('1234567890');

    expect(repoPurchase.removed).not.toBeNull();
    expect(repoPurchaseLine.removed).not.toBeNull();
    assertDispatch(bus, 'purchase.deleted');
  });
});
