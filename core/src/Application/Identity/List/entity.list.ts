import {
  FieldMapList,
  FieldMapRecord,
} from '@/Domain/Identity/List/field-map.list';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { ListRepository } from '@/Domain/Identity/list.repository';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { ListResult } from '@/Domain/Identity/List/list-result';
import { SortDirection, SortField } from '@/Domain/Identity/List/sort-field';
import { InvalidFilterError } from '@/Application/Identity/List/Exception/invalid-filter.error';
import { InvalidSortFieldError } from '@/Application/Identity/List/Exception/invalid-sort-field.error';

export abstract class EntityList<T> {
  protected readonly createdFieldName = 'createdAt';
  protected readonly entityMapping: FieldMapRecord = {
    id: 'id',
    createdBy: 'createdBy',
    createdAt: [FilterType.Range, ValueKind.Date],
    updatedBy: 'updatedBy',
    updatedAt: [FilterType.Range, ValueKind.Date],
  };

  protected fieldMap: FieldMapList;
  protected repository: ListRepository<T>;

  protected constructor(
    repository: ListRepository<T>,
    fieldMapRecord: FieldMapRecord,
  ) {
    this.repository = repository;
    this.fieldMap = new FieldMapList({
      ...this.entityMapping,
      ...fieldMapRecord,
    });
  }

  async dispatch(query: ListQuery): Promise<ListResult> {
    this.checkQuery(query);
    this.handleFilters(query);

    return await this.repository.obtainByQuery(query);
  }

  protected checkQuery(query: ListQuery): void {
    this.isValidFilterOrFail(query);
    this.isValidSortOrFail(query);
  }

  protected isValidFilterOrFail(query: ListQuery): void {
    if (!query.hasFilters()) {
      return;
    }

    for (const filter of query.getFilters()) {
      if (!this.fieldMap.canFilter(filter)) {
        throw new InvalidFilterError(filter.getAlias());
      }
    }
  }

  protected isValidSortOrFail(query: ListQuery): void {
    if (!query.hasSort()) {
      return;
    }

    for (const sort of query.getSort()) {
      if (!this.fieldMap.canSort(sort)) {
        throw new InvalidSortFieldError(sort.getAlias());
      }
    }
  }

  protected handleFilters(query: ListQuery): void {
    if (!query.hasSort() && this.fieldMap.hasField(this.createdFieldName)) {
      // Add default sort by createdAt desc
      const dateSort = new SortField(
        this.createdFieldName,
        SortDirection.Descending,
      );
      query.addSort(dateSort);
    }
  }
}
