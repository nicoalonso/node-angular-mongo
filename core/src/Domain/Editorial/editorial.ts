import { Entity } from '@/Domain/Identity/entity';
import { Address } from '@/Domain/Common/address';
import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';
import { EditorialDescriptor } from '@/Domain/Editorial/editorial-descriptor';

export class Editorial extends Entity {
  private name: string;
  private comercialName: string;
  private contact: EnterpriseContact;
  private address: Address;

  constructor() {
    super();

    this.contact = new EnterpriseContact();
    this.address = new Address();
  }

  static create(
    name: string,
    comercialName: string,
    contact: EnterpriseContact,
    address: Address,
    createdBy: string,
  ): Editorial {
    Editorial.check(name);

    const editorial = new Editorial();
    editorial.name = name;
    editorial.comercialName = comercialName;
    editorial.contact = contact;
    editorial.address = address;
    editorial.init(createdBy);

    return editorial;
  }

  modify(
    name: string,
    comercialName: string,
    contact: EnterpriseContact,
    address: Address,
    updatedBy: string,
  ): void {
    Editorial.check(name);

    this.name = name;
    this.comercialName = comercialName;
    this.contact = contact;
    this.address = address;
    this.updated(updatedBy);
  }

  private static check(name: string): void {
    if (!name || name.trim() === '') {
      throw new NameEmptyError();
    }
  }

  getDescriptor(): EditorialDescriptor {
    return EditorialDescriptor.create(this.id, this.name);
  }

  getName(): string {
    return this.name;
  }

  getComercialName(): string {
    return this.comercialName;
  }

  getContact(): EnterpriseContact {
    return this.contact;
  }

  getAddress(): Address {
    return this.address;
  }
}
