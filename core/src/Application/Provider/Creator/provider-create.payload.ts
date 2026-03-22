import { Payload } from '@/Domain/Identity/payload';
import {
  EnterpriseContactInput,
  EnterpriseContactPayload,
} from '@/Application/Identity/Payload/enterprise-contact.payload';
import {
  AddressInput,
  AddressPayload,
} from '@/Application/Identity/Payload/address.payload';

export interface ProviderCreateInput {
  name: string;
  comercialName: string;
  contact: EnterpriseContactInput;
  address: AddressInput;
  vatNumber: string;
}

export class ProviderCreatePayload extends Payload {
  protected comercialName: string;
  protected contact: EnterpriseContactPayload;
  protected address: AddressPayload;
  protected vatNumber: string;

  constructor(payload: Partial<ProviderCreateInput>) {
    super(payload);

    this.comercialName = this.valet.toString(payload.comercialName)!;
    this.contact = new EnterpriseContactPayload(payload.contact ?? {});
    this.address = new AddressPayload(payload.address ?? {});
    this.vatNumber = this.valet.toString(payload.vatNumber)!;
  }

  getComercialName(): string {
    return this.comercialName;
  }

  getContact(): EnterpriseContactPayload {
    return this.contact;
  }

  getAddress(): AddressPayload {
    return this.address;
  }

  getVatNumber(): string {
    return this.vatNumber;
  }
}
