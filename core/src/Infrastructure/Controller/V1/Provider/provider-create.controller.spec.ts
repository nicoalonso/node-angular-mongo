import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { ProviderCreateInput } from '@/Application/Provider/Creator/provider-create.payload';
import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { ProviderCreate } from '@/Application/Provider/Creator/provider-create';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { ProviderCreateController } from '@/Infrastructure/Controller/V1/Provider/provider-create.controller';
import { Ref } from '../../../../../test/Fixtures/ref';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ProviderViewData } from '@/Presentation/V1/Provider/provider-read.view';

describe('ProviderCreateController', () => {
  let loader: FixturePayload<ProviderCreateInput>;
  let repoProvider: ProviderRepositoryStub;
  let controller: ProviderCreateController;
  let payload: ProviderCreateInput;

  beforeEach(() => {
    loader = new FixturePayload<ProviderCreateInput>();
    repoProvider = new ProviderRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const creator = new ProviderCreate(repoProvider, repoUser);
    controller = new ProviderCreateController(creator);

    payload = loader.load('provider');
  });

  it('should fail when already exists', async () => {
    repoProvider.put(Ref.ProviderAmazon);

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoProvider.error('error');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    const view = await controller.create(payload);

    expect((view.data as ProviderViewData).name).toBe(payload.name);
    expect(repoProvider.stored).not.toBeNull();
  });
});
