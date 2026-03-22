import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { BorrowListController } from '@/Infrastructure/Controller/V1/Borrow/borrow-list.controller';
import { BorrowRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowList } from '@/Application/Borrow/List/borrow-list';

describe('AuthorListController', () => {
  let repoBorrow: BorrowRepositoryStub;
  let controller: BorrowListController;

  beforeEach(() => {
    repoBorrow = new BorrowRepositoryStub();
    const lister = new BorrowList(repoBorrow);
    controller = new BorrowListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoBorrow.error('Database error');

    const params = {} as ListQueryPayload;
    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoBorrow.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
