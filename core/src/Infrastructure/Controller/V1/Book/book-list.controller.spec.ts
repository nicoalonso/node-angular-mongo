import { BookListController } from '@/Infrastructure/Controller/V1/Book/book-list.controller';
import { BookList } from '@/Application/Book/List/book-list';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

describe('BookListController', () => {
  let repoBook: BookRepositoryStub;
  let controller: BookListController;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    const lister = new BookList(repoBook);
    controller = new BookListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoBook.error('Database error');

    const params = {} as ListQueryPayload;
    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoBook.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
