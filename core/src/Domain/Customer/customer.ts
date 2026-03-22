import { Entity } from '@/Domain/Identity/entity';
import { Membership } from '@/Domain/Customer/membership';
import { ContactInfo } from '@/Domain/Customer/contact-info';
import { Address } from '@/Domain/Common/address';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';
import { CustomerDescriptor } from '@/Domain/Customer/customer-descriptor';

export class Customer extends Entity {
  private name: string;
  private surname: string;
  private membership: Membership;
  private contact: ContactInfo;
  private address: Address;
  private vatNumber: string;

  constructor() {
    super();

    this.membership = new Membership();
    this.contact = new ContactInfo();
    this.address = new Address();
  }

  static create(
    name: string,
    surname: string,
    membership: Membership,
    contact: ContactInfo,
    address: Address,
    vatNumber: string,
    createdBy: string,
  ): Customer {
    Customer.check(name);

    const customer = new Customer();
    customer.name = name;
    customer.surname = surname;
    customer.membership = membership;
    customer.contact = contact;
    customer.address = address;
    customer.vatNumber = vatNumber;
    customer.init(createdBy);

    return customer;
  }

  modify(
    name: string,
    surname: string,
    contact: ContactInfo,
    address: Address,
    vatNumber: string,
    active: boolean,
    updatedBy: string,
  ): void {
    Customer.check(name);

    this.name = name;
    this.surname = surname;
    this.contact = contact;
    this.address = address;
    this.vatNumber = vatNumber;

    if (active) {
      this.membership.enable();
    } else {
      this.membership.disable();
    }

    this.updated(updatedBy);
  }

  private static check(name: string): void {
    if (!name || name.trim() === '') {
      throw new NameEmptyError();
    }
  }

  getDescriptor(): CustomerDescriptor {
    return CustomerDescriptor.create(
      this.id,
      this.name,
      this.surname,
      this.vatNumber,
      this.membership.getNumber(),
    );
  }

  getName(): string {
    return this.name;
  }

  getSurname(): string {
    return this.surname;
  }

  getMembership(): Membership {
    return this.membership;
  }

  getContact(): ContactInfo {
    return this.contact;
  }

  getAddress(): Address {
    return this.address;
  }

  getVatNumber(): string {
    return this.vatNumber;
  }
}
