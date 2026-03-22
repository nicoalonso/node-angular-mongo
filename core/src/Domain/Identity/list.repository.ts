import { StoredRepository } from '@/Domain/Identity/stored.repository';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { ListResult } from '@/Domain/Identity/List/list-result';

export interface ListRepository<T> extends StoredRepository<T> {
  obtainById(id: string): Promise<T | null>;
  obtainByQuery(query: ListQuery): Promise<ListResult<T>>;
}
