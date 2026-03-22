import { Payload } from '@/Domain/Identity/payload';
import {
  AddressInput,
  AddressPayload,
} from '@/Application/Identity/Payload/address.payload';
import {
  ContactInput,
  ContactPayload,
} from '@/Application/Customer/Creator/Payload/contact.payload';

export interface CustomerCreateInput {
  name: string;
  surname: string;
  contact: ContactInput;
  address: AddressInput;
  vatNumber: string;
}

export class CustomerCreatePayload extends Payload {
  protected surname: string;
  protected contact: ContactPayload;
  protected address: AddressPayload;
  protected vatNumber: string;

  constructor(payload: Partial<CustomerCreateInput>) {
    super(payload);

    this.surname = this.valet.toString(payload.surname)!;
    this.contact = new ContactPayload(payload.contact ?? {});
    this.address = new AddressPayload(payload.address ?? {});
    this.vatNumber = this.valet.toString(payload.vatNumber)!;
  }

  getSurname(): string {
    return this.surname;
  }

  getContact(): ContactPayload {
    return this.contact;
  }

  getAddress(): AddressPayload {
    return this.address;
  }

  getVatNumber(): string {
    return this.vatNumber;
  }
}
