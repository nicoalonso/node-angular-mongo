import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { ProviderUpdateInput } from '@/Application/Provider/Updater/provider-update.payload';
import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderUpdate } from '@/Application/Provider/Updater/provider-update';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { ProviderUpdateController } from '@/Infrastructure/Controller/V1/Provider/provider-update.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('ProviderUpdateController', () => {
  let loader: FixturePayload<ProviderUpdateInput>;
  let repoProvider: ProviderRepositoryStub;
  let controller: ProviderUpdateController;
  let payload: ProviderUpdateInput;

  beforeEach(() => {
    loader = new FixturePayload<ProviderUpdateInput>();
    repoProvider = new ProviderRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const updater = new ProviderUpdate(repoProvider, repoUser);
    controller = new ProviderUpdateController(updater);
  });

  it('should fail when not found', async () => {
    payload = loader.load('provider');

    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    payload = loader.override({ name: '' }).load('provider');

    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoProvider.error('any error');

    payload = loader.load('provider');

    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when updated', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    payload = loader.load('provider');

    await controller.update('non-existing-id', payload);

    expect(repoProvider.stored).not.toBeNull();
  });
});
