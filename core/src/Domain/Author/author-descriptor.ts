export class AuthorDescriptor {
  private id: string;
  private name: string;

  static create(id: string, name: string): AuthorDescriptor {
    const descriptor = new AuthorDescriptor();
    descriptor.id = id;
    descriptor.name = name;
    return descriptor;
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }
}
