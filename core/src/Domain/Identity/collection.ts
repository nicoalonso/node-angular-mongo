export class Collection<T = any> {
  constructor(public data: T[] = []) {}

  toArray(): T[] {
    return this.data;
  }

  count(): number {
    return this.data.length;
  }

  isEmpty(): boolean {
    return 0 === this.data.length;
  }

  first(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.data[0];
  }

  last(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }

    const lastIndex = this.data.length - 1;
    return this.data[lastIndex];
  }

  add(item: T): void {
    this.data.push(item);
  }

  get(index: number): T | undefined {
    if (index < 0 || index >= this.data.length) {
      return undefined;
    }

    return this.data[index];
  }

  set(index: number, item: T): void {
    if (index < 0 || index >= this.data.length) {
      return;
    }

    this.data[index] = item;
  }

  removeElement(item: T): boolean {
    const index = this.indexOf(item);
    if (index === -1) {
      return false;
    }

    this.remove(index);
    return true;
  }

  remove(index: number): T | undefined {
    if (index < 0 || index >= this.data.length) {
      return undefined;
    }

    const item = this.data[index];
    this.data.splice(index, 1);
    return item;
  }

  clear(): void {
    this.data = [];
  }

  map<U>(
    callbackFn: (value: T, index: number, array: T[]) => U,
  ): Collection<U> {
    const list: U[] = this.data.map(callbackFn);
    return new Collection<U>(list);
  }

  filter(
    predicate: (value: T, index: number, array: T[]) => unknown,
  ): Collection<T> {
    const list: T[] = this.data.filter(predicate);
    return new Collection<T>(list);
  }

  findFirst(
    predicate: (value: T, index: number, array: T[]) => unknown,
  ): T | undefined {
    const item = this.data.find(predicate);
    return item !== undefined ? item : undefined;
  }

  exists(predicate: (value: T, index: number, array: T[]) => unknown): boolean {
    return this.data.some(predicate);
  }

  indexOf(item: T): number {
    return this.data.indexOf(item);
  }

  // make an iterator
  *[Symbol.iterator](): IterableIterator<T> {
    for (const item of this.data) {
      yield item;
    }
  }
}
