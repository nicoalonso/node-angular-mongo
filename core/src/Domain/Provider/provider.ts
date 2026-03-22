import { Entity } from '@/Domain/Identity/entity';
import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';
import { ProviderDescriptor } from '@/Domain/Provider/provider-descriptor';

export class Provider extends Entity {
  private name: string;
  private comercialName: string;
  private contact: EnterpriseContact;
  private address: Address;
  private vatNumber: string;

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
    vatNumber: string,
    createdBy: string,
  ): Provider {
    Provider.check(name);

    const provider = new Provider();
    provider.name = name;
    provider.comercialName = comercialName;
    provider.contact = contact;
    provider.address = address;
    provider.vatNumber = vatNumber;
    provider.init(createdBy);

    return provider;
  }

  modify(
    name: string,
    comercialName: string,
    contact: EnterpriseContact,
    address: Address,
    vatNumber: string,
    updatedBy: string,
  ): void {
    Provider.check(name);

    this.name = name;
    this.comercialName = comercialName;
    this.contact = contact;
    this.address = address;
    this.vatNumber = vatNumber;
    this.updated(updatedBy);
  }

  private static check(name: string): void {
    if (!name || name.trim() === '') {
      throw new NameEmptyError();
    }
  }

  getDescriptor(): ProviderDescriptor {
    return ProviderDescriptor.create(this.id, this.name);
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

  getVatNumber(): string {
    return this.vatNumber;
  }
}
