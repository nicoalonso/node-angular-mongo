import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { AuthorRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import { AuthorList } from '@/Application/Author/List/author-list';
import { AuthorListController } from '@/Infrastructure/Controller/V1/Author/author-list.controller';

describe('AuthorListController', () => {
  let repoAuthor: AuthorRepositoryStub;
  let controller: AuthorListController;

  beforeEach(() => {
    repoAuthor = new AuthorRepositoryStub();
    const lister = new AuthorList(repoAuthor);
    controller = new AuthorListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoAuthor.error('Database error');

    const params = {} as ListQueryPayload;
    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoAuthor.attachAll();

    const params = {} as ListQueryPayload;
    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
