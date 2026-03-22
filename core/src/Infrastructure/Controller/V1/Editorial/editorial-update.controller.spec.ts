import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { EditorialUpdateInput } from '@/Application/Editorial/Updater/editorial-update.payload';
import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialUpdate } from '@/Application/Editorial/Updater/editorial-update';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { EditorialUpdateController } from '@/Infrastructure/Controller/V1/Editorial/editorial-update.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('EditorialUpdateController', () => {
  let loader: FixturePayload<EditorialUpdateInput>;
  let repoEditorial: EditorialRepositoryStub;
  let controller: EditorialUpdateController;

  beforeEach(() => {
    loader = new FixturePayload<EditorialUpdateInput>();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const updater = new EditorialUpdate(repoEditorial, repoUser);
    controller = new EditorialUpdateController(updater);
  });

  it('should fail when not found', async () => {
    const payload = loader.load('editorial');

    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    const payload = loader.override({ name: '' }).load('editorial');

    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoEditorial.error('23546546');

    const payload = loader.load('editorial');

    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when update', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    const payload = loader.load('editorial');

    await controller.update('invalid-id', payload);

    expect(repoEditorial.stored).not.toBeNull();
  });
});
