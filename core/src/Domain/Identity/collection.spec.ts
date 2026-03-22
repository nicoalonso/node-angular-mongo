import { Collection } from '@/Domain/Identity/collection';

describe('Collection', () => {
  it('should create an empty collection', () => {
    const collection = new Collection();

    expect(collection.toArray()).toEqual([]);
    expect(collection.count()).toBe(0);
    expect(collection.isEmpty()).toBeTruthy();

    expect(collection.first()).toBeUndefined();
    expect(collection.last()).toBeUndefined();
    expect(collection.get(0)).toBeUndefined();
    expect(collection.indexOf(1)).toBe(-1);
    expect(collection.removeElement(1)).toBeFalsy();

    expect(collection.filter(() => true).toArray()).toEqual([]);
    expect(collection.findFirst(() => true)).toBeUndefined();
  });

  it('should run when create collection of ints', () => {
    const collection = new Collection([1, 2, 3]);

    expect(collection.toArray()).toEqual([1, 2, 3]);
    expect(collection.count()).toBe(3);
    expect(collection.isEmpty()).toBeFalsy();

    expect(collection.first()).toBe(1);
    expect(collection.last()).toBe(3);
    expect(collection.get(0)).toBe(1);
    expect(collection.indexOf(2)).toBe(1);
    expect(collection.removeElement(2)).toBeTruthy();

    expect(collection.filter((x) => x > 1).toArray()).toEqual([3]);
    expect(collection.findFirst((x) => x > 1)).toBe(3);
  });

  it('should run when create collection of strings', () => {
    const collection = new Collection(['a', 'b', 'c']);

    expect(collection.toArray()).toEqual(['a', 'b', 'c']);
    expect(collection.count()).toBe(3);
    expect(collection.isEmpty()).toBeFalsy();

    expect(collection.first()).toBe('a');
    expect(collection.last()).toBe('c');
    expect(collection.get(0)).toBe('a');
    expect(collection.indexOf('b')).toBe(1);
    expect(collection.removeElement('b')).toBeTruthy();

    expect(collection.filter((x) => x > 'a').toArray()).toEqual(['c']);
    expect(collection.findFirst((x) => x > 'a')).toBe('c');
  });

  it('should run when add element', () => {
    const collection = new Collection<number>();

    collection.add(1);
    collection.add(2);
    collection.add(3);

    expect(collection.count()).toEqual(3);
    expect(collection.toArray()).toEqual([1, 2, 3]);
  });

  it('should run when replace a element', () => {
    const collection = new Collection<number>([1, 2, 3]);

    collection.set(1, 4);

    expect(collection.toArray()).toEqual([1, 4, 3]);
  });

  it('should fail when replace a element', () => {
    const collection = new Collection<number>([1, 2, 3]);

    collection.set(-1, 4);
    collection.set(3, 4);

    expect(collection.toArray()).toEqual([1, 2, 3]);
  });

  it('should run when remove a element', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const result = collection.removeElement(2);

    expect(result).toBeTruthy();
    expect(collection.toArray()).toEqual([1, 3]);
    expect(collection.count()).toEqual(2);
  });

  it('should fail when remove a element not found', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const result = collection.removeElement(4);

    expect(result).toBeFalsy();
    expect(collection.toArray()).toEqual([1, 2, 3]);
    expect(collection.count()).toEqual(3);
  });

  it('should run when remove', () => {
    const collection = new Collection<number>([1, 2, 3]);

    collection.remove(1);

    expect(collection.toArray()).toEqual([1, 3]);
    expect(collection.count()).toEqual(2);
  });

  it('should fail when remove wrong index', () => {
    const collection = new Collection<number>([1, 2, 3]);

    collection.remove(-1);
    collection.remove(3);

    expect(collection.toArray()).toEqual([1, 2, 3]);
    expect(collection.count()).toEqual(3);
  });

  it('should run when clear', () => {
    const collection = new Collection<number>([1, 2, 3]);

    collection.clear();

    expect(collection.toArray()).toEqual([]);
    expect(collection.count()).toEqual(0);
  });

  it('should run when map', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const mapped = collection.map((x) => x * 2);

    expect(mapped.toArray()).toEqual([2, 4, 6]);
  });

  it('should run when filter', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const filtered = collection.filter((x) => x > 1);

    expect(filtered.toArray()).toEqual([2, 3]);
  });

  it('should run when find first', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const found = collection.findFirst((x) => x > 1);

    expect(found).toBe(2);
  });

  it('should run when exists', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const exists = collection.exists((x) => x > 1);
    const notExists = collection.exists((x) => x > 3);

    expect(exists).toBeTruthy();
    expect(notExists).toBeFalsy();
  });

  it('should run when iterate', () => {
    const collection = new Collection<number>([1, 2, 3]);

    const items: number[] = [];
    for (const item of collection) {
      items.push(item);
    }

    expect(items).toEqual([1, 2, 3]);
  });
});
