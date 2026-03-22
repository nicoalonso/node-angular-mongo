import { Entity } from '@/Domain/Identity/entity';
import { ListResult } from '@/Domain/Identity/List/list-result';
import { PaginationView } from '@/Presentation/Identity/pagination.view';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';

export type SerializerFn<T = Entity, U = EntityViewData> = (item: T) => U;

export class ListView<T = Entity, U = EntityViewData> {
  public readonly items: U[];
  public readonly pagination: PaginationView;

  constructor(result: ListResult, serializerFn: SerializerFn<T, U>) {
    this.items = result.getItems().toArray().map(serializerFn);
    this.pagination = new PaginationView(result.getPagination());
  }

  getItems(): U[] {
    return this.items;
  }

  getPagination(): PaginationView {
    return this.pagination;
  }
}
