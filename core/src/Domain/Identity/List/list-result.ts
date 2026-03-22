import { Collection } from '@/Domain/Identity/collection';
import { Pagination } from '@/Domain/Identity/List/pagination';

export class ListResult<T = unknown> {
  private readonly items: Collection<T>;
  private readonly pagination: Pagination;

  constructor(
    items: Collection<T> | null = null,
    pagination: Pagination | null = null,
  ) {
    this.items = items ?? new Collection<T>();
    this.pagination = pagination ?? new Pagination();
  }

  getItems(): Collection<T> {
    return this.items;
  }

  getPagination(): Pagination {
    return this.pagination;
  }
}
