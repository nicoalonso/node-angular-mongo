import { ListResult } from '@/Domain/Identity/List/list-result';
import { Collection } from '@/Domain/Identity/collection';
import { Pagination } from '@/Domain/Identity/List/pagination';

describe('ListResult', () => {
  it('should run when empty', () => {
    const result = new ListResult();

    expect(result.getItems().isEmpty()).toBeTruthy();
    expect(result.getPagination().getPage()).toEqual(1);
  });

  it('should run when create', () => {
    const items = new Collection<string>(['item1', 'item2']);
    const pagination = new Pagination(200, 10, 20);
    const result = new ListResult(items, pagination);

    expect(result.getItems().toArray()).toEqual(['item1', 'item2']);
    expect(result.getPagination().getPage()).toEqual(10);
  });
});
