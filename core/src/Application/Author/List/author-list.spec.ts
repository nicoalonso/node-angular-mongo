import { AuthorList } from '@/Application/Author/List/author-list';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { AuthorRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/author.repository-stub';
import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import { InvalidFilterError } from '@/Application/Identity/List/Exception/invalid-filter.error';
import { InvalidSortFieldError } from '@/Application/Identity/List/Exception/invalid-sort-field.error';

describe('AuthorList', () => {
  let repoAuthor: AuthorRepositoryStub;
  let lister: AuthorList;

  beforeEach(() => {
    repoAuthor = new AuthorRepositoryStub();
    lister = new AuthorList(repoAuthor);
  });

  it('should run when list', async () => {
    repoAuthor.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });

  it('should fail when invalid filter', async () => {
    const params = { test: 'value' } as ListQueryPayload;
    const query = ListQuery.parse(params);

    const promise = lister.dispatch(query);

    await expect(promise).rejects.toThrow(InvalidFilterError);
  });

  it('should fail when invalid sort field', async () => {
    const params = { sort: 'test' };
    const query = ListQuery.parse(params);

    const promise = lister.dispatch(query);

    await expect(promise).rejects.toThrow(InvalidSortFieldError);
  });

  it('should run when empty', async () => {
    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeTruthy();
  });
});
