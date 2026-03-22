import { ListQuery } from '@/Domain/Identity/List/list-query';
import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import { FilterField } from '@/Domain/Identity/List/filter-field';
import { SortField } from '@/Domain/Identity/List/sort-field';
import { FilterRange } from '@/Domain/Identity/List/filter-range';

describe('ListQuery', () => {
  it('should run when create', () => {
    const query = new ListQuery();

    expect(query.getFilters().isEmpty()).toBeTruthy();
    expect(query.getSort().isEmpty()).toBeTruthy();
    expect(query.getPage()).toBe(1);
    expect(query.getLimit()).toBe(10);
    expect(query.getOffset()).toBe(0);

    expect(query.hasFilters()).toBeFalsy();
    expect(query.hasSort()).toBeFalsy();
  });

  it('should valid when parse with filters', () => {
    const params = {
      test1: 'value1',
      test2: 'value2',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    expect(query.getFilters().isEmpty()).toBeFalsy();
    expect(query.getFilters().count()).toBe(2);
    const firstFilter = query.getFilters().first()!;
    expect(firstFilter.getName()).toBe('test1');
    expect(firstFilter.getValue()).toBe('value1');
  });

  it('should not found when filter not exists', () => {
    const params = {
      test1: 'value1',
      test2: 'value2',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    const filter = query.findFilter('test3');

    expect(filter).toBeUndefined();
  });

  it('should found when filter exists', () => {
    const params = {
      test1: 'value1',
      test2: 'value2',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    const filter = query.findFilter('test2');

    expect(filter).not.toBeUndefined();
  });

  it('should run when add filter', () => {
    const query = new ListQuery();
    const filter = new FilterField('test', 'value');

    query.addFilter(filter);

    expect(query.getFilters().isEmpty()).toBeFalsy();
    expect(query.getFilters().count()).toBe(1);
    const firstFilter = query.getFilters().first()!;
    expect(firstFilter.getName()).toBe('test');
    expect(firstFilter.getValue()).toBe('value');
  });

  it('should valid when parse with sort', () => {
    const sort = 'test1,-test2';
    const params = {
      sort,
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    expect(query.getSort().isEmpty()).toBeFalsy();
    expect(query.getSort().count()).toBe(2);
    const firstSort = query.getSort().first()!;
    expect(firstSort.getName()).toBe('test1');
    expect(firstSort.isAscending()).toBeTruthy();
  });

  it('should not found when sort field not exists', () => {
    const sort = 'test1,-test2';
    const params = {
      sort,
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    const sortField = query.findSort('test3');

    expect(sortField).toBeUndefined();
  });

  it('should found when sort field exists', () => {
    const sort = 'test1,-test2';
    const params = {
      sort,
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    const sortField = query.findSort('test2');

    expect(sortField).not.toBeUndefined();
  });

  it('should run when space before field', () => {
    const sort = ' test1';
    const params = {
      sort,
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    const sortField = query.findSort('test1');

    expect(sortField).not.toBeUndefined();
  });

  it('should run when add sort field', () => {
    const query = new ListQuery();
    const sortField = new SortField('test');

    query.addSort(sortField);

    expect(query.getSort().isEmpty()).toBeFalsy();
    expect(query.getSort().count()).toBe(1);
    const firstSort = query.getSort().first()!;
    expect(firstSort.getName()).toBe('test');
    expect(firstSort.isAscending()).toBeTruthy();
  });

  it('should valid when parse with pagination', () => {
    const params = {
      page: '2',
      limit: '20',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    expect(query.getPage()).toBe(2);
    expect(query.getLimit()).toBe(20);
    expect(query.getOffset()).toBe(20);
  });

  it('should valid when parse with page two', () => {
    const params = {
      page: '2',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    expect(query.getPage()).toBe(2);
    expect(query.getLimit()).toBe(10);
    expect(query.getOffset()).toBe(10);
  });

  it('should range when values', () => {
    const params = {
      fromAge: '18',
      toAge: '50',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    expect(query.hasFilters()).toBeTruthy();
    expect(query.getFilters().count()).toBe(1);
    const firstFilter = query.getFilters().first()!;
    expect(firstFilter.getName()).toBe('age');
    expect((firstFilter.getValue() as FilterRange).getFrom()).toEqual('18');
    expect((firstFilter.getValue() as FilterRange).getTo()).toEqual('50');
  });

  it('should run when remove filter', () => {
    const params = {
      test1: 'value1',
      test2: 'value2',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    query.removeFilter('test1');

    expect(query.getFilters().isEmpty()).toBeFalsy();
    expect(query.getFilters().count()).toBe(1);
    const firstFilter = query.getFilters().first()!;
    expect(firstFilter.getName()).toBe('test2');
    expect(firstFilter.getValue()).toBe('value2');
  });

  it('should run when empty values', () => {
    const params = {
      test1: '',
      sort: '',
    } as ListQueryPayload;
    const query = ListQuery.parse(params);

    expect(query.getFilters().isEmpty()).toBeTruthy();
    expect(query.getSort().isEmpty()).toBeTruthy();
  });
});
