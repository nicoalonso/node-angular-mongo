import { Valet } from '@/Domain/Identity/valet';
import { Collection } from '@/Domain/Identity/collection';
import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  FilterField,
  FilterFieldCollection,
} from '@/Domain/Identity/List/filter-field';
import {
  SortField,
  SortFieldCollection,
} from '@/Domain/Identity/List/sort-field';
import { ValueParser } from '@/Domain/Identity/List/value-kind';
import {
  FilterRangeInterval,
  intervalCheck,
} from '@/Domain/Identity/List/filter-range-interval';
import { FilterType } from '@/Domain/Identity/List/filter-type';

const FIRST_PAGE: number = 1;
const DEFAULT_PAGE_LIMIT: number = 10;
const INTERNAL_FIELDS: string[] = ['page', 'limit', 'sort'];

export class ListQuery {
  private readonly filters: FilterFieldCollection;
  private readonly sort: SortFieldCollection;
  private readonly page: number;
  private readonly limit: number;

  constructor(
    filters: FilterFieldCollection | null = null,
    sort: SortFieldCollection | null = null,
    page: number | null = null,
    limit: number | null = null,
  ) {
    this.filters = filters ?? new Collection<FilterField>();
    this.sort = sort ?? new Collection<SortField>();
    this.page = page !== null && page >= FIRST_PAGE ? page : FIRST_PAGE;
    this.limit = limit !== null && limit > 0 ? limit : DEFAULT_PAGE_LIMIT;
  }

  static parse(payload: ListQueryPayload): ListQuery {
    const valet = new Valet();
    const page = valet.toInt(payload.page, FIRST_PAGE);
    const limit = valet.toInt(payload.limit, DEFAULT_PAGE_LIMIT);
    const sortValue = valet.toString(payload.sort);
    const sort = ListQuery.parseSortKey(sortValue);
    const filters = ListQuery.parseFilters(payload, valet);

    return new ListQuery(filters, sort, page, limit);
  }

  private static parseFilters(
    payload: ListQueryPayload,
    valet: Valet,
  ): FilterFieldCollection {
    const filters = new Collection<FilterField>();

    const keyList = Object.keys(payload).filter(
      (key) => !INTERNAL_FIELDS.includes(key),
    );

    for (const name of keyList) {
      const value = valet.toString(payload[name])!;
      if (valet.isEmpty(value)) {
        continue;
      }
      const [intervalName, interval] = intervalCheck(name);

      if (interval === FilterRangeInterval.None) {
        filters.add(new FilterField(name, value));
        continue;
      }

      let filter = filters.findFirst((item: FilterField) =>
        item.is(intervalName),
      );
      if (!filter) {
        filter = new FilterField(intervalName, value, FilterType.Range);
        filters.add(filter);
      }
      filter.range(interval, value);
    }

    return filters;
  }

  private static parseSortKey(sortValue: string | null): SortFieldCollection {
    const sort = new Collection<SortField>();
    if (!sortValue) {
      return sort;
    }

    const list = ValueParser.toList(sortValue);
    for (const sortItem of list) {
      if (!sortItem.trim()) {
        // istanbul ignore next
        continue;
      }
      sort.add(SortField.fromString(sortItem));
    }

    return sort;
  }

  hasFilters(): boolean {
    return !this.filters.isEmpty();
  }

  addFilter(filter: FilterField): void {
    this.filters.add(filter);
  }

  removeFilter(filterName: string): void {
    const filter = this.findFilter(filterName);
    if (filter) {
      this.filters.removeElement(filter);
    }
  }

  findFilter(filterName: string): FilterField | undefined {
    return this.filters.findFirst((item: FilterField) => item.is(filterName));
  }

  getFilters(): FilterFieldCollection {
    return this.filters;
  }

  hasSort(): boolean {
    return !this.sort.isEmpty();
  }

  addSort(sort: SortField): void {
    this.sort.add(sort);
  }

  findSort(sortName: string): SortField | undefined {
    return this.sort.findFirst((item: SortField) => item.is(sortName));
  }

  getSort(): SortFieldCollection {
    return this.sort;
  }

  getPage(): number {
    return this.page;
  }

  getLimit(): number {
    return this.limit;
  }

  getOffset(): number {
    return (this.page - FIRST_PAGE) * this.limit;
  }
}
