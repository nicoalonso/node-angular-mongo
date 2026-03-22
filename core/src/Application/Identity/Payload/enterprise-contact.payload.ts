import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface EnterpriseContactInput {
  email: string;
  website: string;
  phone1: string;
  phone2: string;
}

export class EnterpriseContactPayload extends Payload {
  protected email: string;
  protected website: string;
  protected phone1: string;
  protected phone2: string;

  constructor(payload: Partial<EnterpriseContactInput>) {
    super(payload as PayloadInput);
    this.email = this.valet.toString(payload.email)!;
    this.website = this.valet.toString(payload.website)!;
    this.phone1 = this.valet.toString(payload.phone1)!;
    this.phone2 = this.valet.toString(payload.phone2)!;
  }

  getEmail(): string {
    return this.email;
  }

  getWebsite(): string {
    return this.website;
  }

  getPhone1(): string {
    return this.phone1;
  }

  getPhone2(): string {
    return this.phone2;
  }
}
