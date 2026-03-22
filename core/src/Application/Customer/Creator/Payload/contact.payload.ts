import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface ContactInput {
  email: string;
  website: string;
  phone1: string;
  phone2: string;
}

export class ContactPayload extends Payload {
  protected email: string;
  protected phone1: string;
  protected phone2: string;

  constructor(payload: Partial<ContactInput>) {
    super(payload as PayloadInput);
    this.email = this.valet.toString(payload.email)!;
    this.phone1 = this.valet.toString(payload.phone1)!;
    this.phone2 = this.valet.toString(payload.phone2)!;
  }

  getEmail(): string {
    return this.email;
  }

  getPhone1(): string {
    return this.phone1;
  }

  getPhone2(): string {
    return this.phone2;
  }
}
