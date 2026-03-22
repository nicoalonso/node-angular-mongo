import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { PurchaseRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { ProviderDelete } from '@/Application/Provider/Eraser/provider-delete';
import { ProviderDeleteController } from '@/Infrastructure/Controller/V1/Provider/provider-delete.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('ProviderDeleteController', () => {
  let repoProvider: ProviderRepositoryStub;
  let repoPurchase: PurchaseRepositoryStub;
  let controller: ProviderDeleteController;

  beforeEach(() => {
    repoProvider = new ProviderRepositoryStub();
    repoPurchase = new PurchaseRepositoryStub(repoProvider);
    const eraser = new ProviderDelete(repoProvider, repoPurchase);
    controller = new ProviderDeleteController(eraser);
  });

  it('should fail when not found', async () => {
    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoProvider.put(Ref.ProviderAmazon);
    repoPurchase.attach(Ref.PurchaseAmazonInv1);

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoProvider.error('error');

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when removed', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    await controller.delete('invalid-id');

    expect(repoProvider.removed).not.toBeNull();
  });
});
