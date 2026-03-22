export class ProviderDescriptor {
  private id: string;
  private name: string;

  static create(id: string, name: string): ProviderDescriptor {
    const descriptor = new ProviderDescriptor();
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
