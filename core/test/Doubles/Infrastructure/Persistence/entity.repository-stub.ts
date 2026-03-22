import { ListRepository } from '@/Domain/Identity/list.repository';
import { Collection } from '@/Domain/Identity/collection';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { ListResult } from '@/Domain/Identity/List/list-result';
import { Pagination } from '@/Domain/Identity/List/pagination';
import { Ref } from '../../../Fixtures/ref';

export abstract class EntityRepositoryStub<T> implements ListRepository<T> {
  protected repositoryData: Map<Ref, T>;
  public list: Collection<T>;
  public read: T | null = null;
  public stored: T | null = null;
  public removed: string | null = null;
  // Query strings and errors
  public query: ListQuery | null = null;
  public queryFilter: any;
  public exception: Error | null = null;

  protected constructor() {
    this.repositoryData = new Map<Ref, T>();
    this.list = new Collection<T>();
    this.makeFixtures();
  }

  obtainById(id: string): Promise<T | null> {
    this.queryFilter = id;
    this.throwError();

    return Promise.resolve(this.read);
  }

  obtainByQuery(query: ListQuery): Promise<ListResult<T>> {
    this.query = query;
    this.throwError();

    const pagination = new Pagination(
      this.list.count(),
      query.getPage(),
      query.getLimit(),
    );
    const result = new ListResult<T>(this.list, pagination);

    return Promise.resolve(result);
  }

  save(element: T): Promise<void> {
    this.throwError();
    this.stored = element;

    return Promise.resolve();
  }

  remove(id: string): Promise<void> {
    this.removed = id;
    this.throwError();

    return Promise.resolve();
  }

  attachAll(): Collection<T> {
    const data: T[] = Array.from(this.repositoryData.values());
    this.list = new Collection<T>(data);
    return this.list;
  }

  attach(ref: Ref): T | undefined {
    const item: T | undefined = this.get(ref);
    if (item) {
      this.list.add(item);
    }

    return item;
  }

  manualAttach(item: T): void {
    this.list.add(item);
  }

  put(ref: Ref): T | undefined {
    const item: T | undefined = this.get(ref);
    if (item) {
      this.read = item;
    }

    return item;
  }

  manualPut(item: T): void {
    this.read = item;
  }

  clear(): void {
    this.list.clear();
  }

  get(ref: Ref): T | undefined {
    return this.repositoryData.get(ref);
  }

  error(exception: Error | string): void {
    if (typeof exception === 'string') {
      this.exception = new Error(exception);
    } else {
      this.exception = exception;
    }
  }

  protected throwError(): void {
    if (this.exception) {
      throw this.exception;
    }
  }

  protected abstract makeFixtures(): void;

  protected addFixture(ref: Ref, element: T): void {
    this.repositoryData.set(ref, element);
  }
}
