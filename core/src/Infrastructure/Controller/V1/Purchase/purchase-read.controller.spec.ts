import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { PurchaseRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { PurchaseReadController } from '@/Infrastructure/Controller/V1/Purchase/purchase-read.controller';
import { PurchaseRead } from '@/Application/Purchase/Reader/purchase-read';
import { PurchaseReadViewData } from '@/Presentation/V1/Purchase/purchase-read.view';

describe('PurchaseReadController', () => {
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let controller: PurchaseReadController;

  beforeEach(() => {
    repoPurchase = new PurchaseRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub(repoPurchase);
    const reader = new PurchaseRead(repoPurchase, repoPurchaseLine);
    controller = new PurchaseReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.read('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoPurchase.error('Database error');

    const promise = controller.read('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const author = repoPurchase.put(Ref.PurchaseAmazonInv1);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);

    const view = await controller.read('author-id-1');

    expect((view.data as PurchaseReadViewData).invoice.number).toEqual(
      author?.getInvoice().getNumber(),
    );
  });
});
