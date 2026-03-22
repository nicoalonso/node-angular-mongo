import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface AddressInput {
  street: string;
  postalCode: string;
  city: string;
  province: string;
  country: string;
}

export class AddressPayload extends Payload {
  protected street: string;
  protected postalCode: string;
  protected city: string;
  protected province: string;
  protected country: string;

  constructor(payload: Partial<AddressInput>) {
    super(payload as PayloadInput);
    this.street = this.valet.toString(payload.street)!;
    this.postalCode = this.valet.toString(payload.postalCode)!;
    this.city = this.valet.toString(payload.city)!;
    this.province = this.valet.toString(payload.province)!;
    this.country = this.valet.toString(payload.country)!;
  }

  getStreet(): string {
    return this.street;
  }

  getPostalCode(): string {
    return this.postalCode;
  }

  getCity(): string {
    return this.city;
  }

  getProvince(): string {
    return this.province;
  }

  getCountry(): string {
    return this.country;
  }
}
