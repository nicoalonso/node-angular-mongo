export class CustomerDescriptor {
  private id: string;
  private name: string;
  private surname: string;
  private vatNumber: string;
  private number: string;

  static create(
    id: string,
    name: string,
    surname: string,
    vatNumber: string,
    number: string,
  ): CustomerDescriptor {
    const descriptor = new CustomerDescriptor();
    descriptor.id = id;
    descriptor.name = name;
    descriptor.surname = surname;
    descriptor.vatNumber = vatNumber;
    descriptor.number = number;
    return descriptor;
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getSurname(): string {
    return this.surname;
  }

  getVatNumber(): string {
    return this.vatNumber;
  }

  getNumber(): string {
    return this.number;
  }
}
