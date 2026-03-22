export class EditorialDescriptor {
  private id: string;
  private name: string;

  static create(id: string, name: string): EditorialDescriptor {
    const descriptor = new EditorialDescriptor();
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
