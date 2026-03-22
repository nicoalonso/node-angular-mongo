export interface StoredRepository<T> {
  save(element: T): Promise<void>;
  remove(id: string): Promise<void>;
}
