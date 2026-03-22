import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { EditorialListController } from '@/Infrastructure/Controller/V1/Editorial/editorial-list.controller';
import { EditorialList } from '@/Application/Editorial/List/editorial-list';

describe('EditorialListController', () => {
  let repoEditorial: EditorialRepositoryStub;
  let controller: EditorialListController;

  beforeEach(() => {
    repoEditorial = new EditorialRepositoryStub();
    const lister = new EditorialList(repoEditorial);
    controller = new EditorialListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoEditorial.error('Database error');

    const params = {} as ListQueryPayload;
    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoEditorial.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
