import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderReadController } from '@/Infrastructure/Controller/V1/Provider/provider-read.controller';
import { ProviderRead } from '@/Application/Provider/Reader/provider-read';
import { ProviderViewData } from '@/Presentation/V1/Provider/provider-read.view';

describe('ProviderReadController', () => {
  let repoProvider: ProviderRepositoryStub;
  let controller: ProviderReadController;

  beforeEach(() => {
    repoProvider = new ProviderRepositoryStub();
    const reader = new ProviderRead(repoProvider);
    controller = new ProviderReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.getProvider('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoProvider.error('Database error');

    const promise = controller.getProvider('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const provider = repoProvider.put(Ref.ProviderBestBuy);

    const view = await controller.getProvider('provider-id-1');

    expect((view.data as ProviderViewData).name).toEqual(provider?.getName());
  });
});
