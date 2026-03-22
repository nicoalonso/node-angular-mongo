import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderListController } from '@/Infrastructure/Controller/V1/Provider/provider-list.controller';
import { ProviderList } from '@/Application/Provider/List/provider-list';

describe('ProviderListController', () => {
  let repoProvider: ProviderRepositoryStub;
  let controller: ProviderListController;

  beforeEach(() => {
    repoProvider = new ProviderRepositoryStub();
    const lister = new ProviderList(repoProvider);
    controller = new ProviderListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoProvider.error('Database error');

    const params = {} as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoProvider.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
