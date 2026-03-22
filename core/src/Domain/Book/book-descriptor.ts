export class BookDescriptor {
  private id: string;
  private title: string;
  private isbn: string;

  static create(id: string, title: string, isbn: string): BookDescriptor {
    const descriptor = new BookDescriptor();
    descriptor.id = id;
    descriptor.title = title;
    descriptor.isbn = isbn;
    return descriptor;
  }

  getId(): string {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }

  getIsbn(): string {
    return this.isbn;
  }
}
