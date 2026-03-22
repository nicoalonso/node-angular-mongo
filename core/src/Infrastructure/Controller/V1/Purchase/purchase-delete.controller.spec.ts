import { PurchaseRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseDelete } from '@/Application/Purchase/Eraser/purchase-delete';
import { PurchaseDeleteController } from '@/Infrastructure/Controller/V1/Purchase/purchase-delete.controller';
import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('PurchaseDeleteController', () => {
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let bus: DomainBusStub;
  let controller: PurchaseDeleteController;

  beforeEach(() => {
    repoPurchase = new PurchaseRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub();
    bus = new DomainBusStub();
    const eraser = new PurchaseDelete(repoPurchase, repoPurchaseLine, bus);
    controller = new PurchaseDeleteController(eraser);
  });

  it('should fail when not found', async () => {
    const promise = controller.delete('non-existing-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when server error', async () => {
    repoPurchase.error('server error');

    const promise = controller.delete('54654654');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when removed', async () => {
    repoPurchase.put(Ref.PurchaseAmazonInv1);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);

    await controller.delete('54654654');

    expect(repoPurchase.removed).not.toBeNull();
    expect(repoPurchaseLine.removed).not.toBeNull();
    assertDispatch(bus, 'purchase.deleted');
  });
});
