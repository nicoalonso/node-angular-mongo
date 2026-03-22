import { Payload } from '@/Domain/Identity/payload';
import {
  AddressInput,
  AddressPayload,
} from '@/Application/Identity/Payload/address.payload';
import {
  EnterpriseContactInput,
  EnterpriseContactPayload,
} from '@/Application/Identity/Payload/enterprise-contact.payload';

export interface EditorialCreateInput {
  name: string;
  comercialName: string;
  contact: EnterpriseContactInput;
  address: AddressInput;
}

export class EditorialCreatePayload extends Payload {
  protected comercialName: string;
  protected address: AddressPayload;
  protected contact: EnterpriseContactPayload;

  constructor(payload: Partial<EditorialCreateInput>) {
    super(payload);

    this.comercialName = this.valet.toString(payload.comercialName)!;
    this.address = new AddressPayload(payload.address ?? {});
    this.contact = new EnterpriseContactPayload(payload.contact ?? {});
  }

  getComercialName(): string {
    return this.comercialName;
  }

  getAddress(): AddressPayload {
    return this.address;
  }

  getContact(): EnterpriseContactPayload {
    return this.contact;
  }
}
