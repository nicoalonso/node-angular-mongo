// istanbul ignore file
import { Model, QueryOptions, SortOrder } from 'mongoose';
import { match } from 'ts-pattern';
import { Valet } from '@/Domain/Identity/valet';
import { ListRepository } from '@/Domain/Identity/list.repository';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { ListResult } from '@/Domain/Identity/List/list-result';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { FilterRange } from '@/Domain/Identity/List/filter-range';
import { FilterField } from '@/Domain/Identity/List/filter-field';
import { Pagination } from '@/Domain/Identity/List/pagination';
import { Collection } from '@/Domain/Identity/collection';

export abstract class MongoRepository<T> implements ListRepository<T> {
  protected valet: Valet;

  protected constructor(private model: Model<T>) {
    this.valet = new Valet();
  }

  protected abstract make(): T;

  async obtainById(id: string): Promise<T | null> {
    return await this.findOneBy({ _id: id });
  }

  async save(element: T): Promise<void> {
    const data = this.prime(element);
    const elementId = data['_id'] as string;

    await this.model
      .updateOne({ _id: elementId }, { $set: data }, { upsert: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    await this.model.deleteOne({ _id: id }).exec();
  }

  async obtainByQuery(query: ListQuery): Promise<ListResult<T>> {
    const where = this.makeWhere(query);
    const sort = this.makeSort(query);

    const count = await this.model.countDocuments(where).exec();

    const items = await this.model
      .find(where)
      .skip(query.getOffset())
      .limit(query.getLimit())
      .sort(sort)
      .lean()
      .exec();

    const collection = new Collection<T>(
      items.map((item) => this.hydrate(item)),
    );
    const pagination = new Pagination(count, query.getPage(), query.getLimit());
    return new ListResult<T>(collection, pagination);
  }

  private makeWhere(query: ListQuery): object {
    const where = {};
    if (!query.hasFilters()) {
      return where;
    }

    for (const filter of query.getFilters()) {
      if (!filter || !filter.hasValue()) {
        continue;
      }

      const value = match(filter.getType())
        .with(
          FilterType.Wildcard,
          () => new RegExp(filter.getValue() as string, 'i'),
        )
        .with(
          FilterType.Fuzzy,
          () => new RegExp(filter.getValue() as string, 'i'),
        )
        .with(FilterType.Range, () => this.rangeFilter(filter))
        .with(FilterType.In, () => ({ $in: filter.getValue() }))
        .with(FilterType.All, () => ({ $all: filter.getValue() }))
        .with(FilterType.Exists, () => ({ $exists: filter.getValue() }))
        .otherwise(() => filter.getValue());

      if (null !== value) {
        where[filter.getName()] = value;
      }
    }

    return where;
  }

  private rangeFilter(filter: FilterField): object | null {
    if (!filter.isRange()) {
      return null;
    }

    const range = filter.getValue() as FilterRange;
    const rangeQuery = {};
    if (range.hasFrom()) {
      rangeQuery['$gte'] = range.getFrom();
    }
    if (range.hasTo()) {
      rangeQuery['$lte'] = range.getTo();
    }

    return rangeQuery;
  }

  private makeSort(query: ListQuery): Record<string, SortOrder> {
    const sort = {};
    if (!query.hasSort()) {
      return sort;
    }

    for (const sortElement of query.getSort()) {
      if (!sortElement) {
        continue;
      }

      sort[sortElement.getName()] = sortElement.isAscending() ? 1 : -1;
    }

    return sort;
  }

  protected async findOneBy(query: object): Promise<T | null> {
    const item = (await this.model.findOne(query).lean().exec()) as object;
    if (!item) {
      return null;
    }

    return this.hydrate(item);
  }

  protected async findBy(query: object, options?: QueryOptions): Promise<T[]> {
    const validOptions: QueryOptions = {
      ...options,
      lean: true,
    };

    const items = (await this.model
      .find(query, null, validOptions)
      .exec()) as object[];

    return items.map((item) => this.hydrate(item));
  }

  protected hydrate(item: object): T {
    const entity = this.make();

    Object.defineProperty(entity, 'id', { value: item['_id'] });
    this.hydrateNested(item, entity as object);

    return entity;
  }

  private hydrateNested(item: object, entity: object): void {
    for (const key of Object.keys(entity)) {
      if (!Reflect.has(item, key)) {
        continue;
      }

      const value: unknown = item[key];
      if (
        null !== value &&
        this.valet.isObject(value) &&
        !this.valet.isDate(value)
      ) {
        this.hydrateNested(value as object, entity[key] as object);
        continue;
      }

      // for populate objects
      if (
        this.valet.isObject(entity[key]) &&
        this.valet.isString(value) &&
        Reflect.has(entity[key] as object, 'id')
      ) {
        Reflect.defineProperty(entity[key] as object, 'id', { value });
        continue;
      }

      Reflect.defineProperty(entity, key, { value });
    }
  }

  protected prime(entity: T): object {
    const entries = Object.entries(entity as object);
    const aux = Object.fromEntries(entries);

    return {
      _id: aux['id'] as string,
      ...aux,
    };
  }
}
