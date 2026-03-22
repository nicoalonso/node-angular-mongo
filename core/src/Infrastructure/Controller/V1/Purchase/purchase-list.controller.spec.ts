import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PurchaseList } from '@/Application/Purchase/List/purchase-list';
import { PurchaseRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseListController } from '@/Infrastructure/Controller/V1/Purchase/purchase-list.controller';

describe('PurchaseListController', () => {
  let repoPurchase: PurchaseRepositoryStub;
  let controller: PurchaseListController;

  beforeEach(() => {
    repoPurchase = new PurchaseRepositoryStub();
    const lister = new PurchaseList(repoPurchase);
    controller = new PurchaseListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoPurchase.error('Database error');

    const params = {} as ListQueryPayload;
    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoPurchase.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
