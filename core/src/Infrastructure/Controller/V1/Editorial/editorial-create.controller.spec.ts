import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { EditorialCreateInput } from '@/Application/Editorial/Creator/editorial-create.payload';
import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialCreate } from '@/Application/Editorial/Creator/editorial-create';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { EditorialCreateController } from '@/Infrastructure/Controller/V1/Editorial/editorial-create.controller';
import { Ref } from '../../../../../test/Fixtures/ref';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { EditorialViewData } from '@/Presentation/V1/Editorial/editorial-read.view';

describe('EditorialCreateController', () => {
  let loader: FixturePayload<EditorialCreateInput>;
  let repoEditorial: EditorialRepositoryStub;
  let controller: EditorialCreateController;
  let payload: EditorialCreateInput;

  beforeEach(() => {
    loader = new FixturePayload<EditorialCreateInput>();
    repoEditorial = new EditorialRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const creator = new EditorialCreate(repoEditorial, repoUser);
    controller = new EditorialCreateController(creator);

    payload = loader.load('editorial');
  });

  it('should fail when already exists', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoEditorial.error('any error');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    const view = await controller.create(payload);

    expect((view.data as EditorialViewData).name).toBe(payload.name);
    expect(repoEditorial.stored).not.toBeNull();
  });
});
