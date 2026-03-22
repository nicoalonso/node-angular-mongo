import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { SaleRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { SaleListController } from '@/Infrastructure/Controller/V1/Sale/sale-list.controller';
import { SaleList } from '@/Application/Sale/List/sale-list';

describe('SaleListController', () => {
  let repoSale: SaleRepositoryStub;
  let controller: SaleListController;

  beforeEach(() => {
    repoSale = new SaleRepositoryStub();
    const lister = new SaleList(repoSale);
    controller = new SaleListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoSale.error('Database error');

    const params = {} as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoSale.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
