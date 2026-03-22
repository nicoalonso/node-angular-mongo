import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { EditorialReadController } from '@/Infrastructure/Controller/V1/Editorial/editorial-read.controller';
import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialRead } from '@/Application/Editorial/Reader/editorial-read';
import { EditorialViewData } from '@/Presentation/V1/Editorial/editorial-read.view';

describe('EditorialReadController', () => {
  let repoEditorial: EditorialRepositoryStub;
  let controller: EditorialReadController;

  beforeEach(() => {
    repoEditorial = new EditorialRepositoryStub();
    const reader = new EditorialRead(repoEditorial);
    controller = new EditorialReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.getEditorial('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoEditorial.error('Database error');

    const promise = controller.getEditorial('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const editorial = repoEditorial.put(Ref.EditorialAnaya);

    const view = await controller.getEditorial('editorial-id-1');

    expect((view.data as EditorialViewData).name).toEqual(editorial?.getName());
  });
});
