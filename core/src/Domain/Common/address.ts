export class Address {
  private street: string;
  private postalCode: string;
  private city: string;
  private province: string;
  private country: string;

  static create(
    street: string,
    postalCode: string,
    city: string,
    province: string,
    country: string,
  ): Address {
    const address = new Address();

    address.street = street;
    address.postalCode = postalCode;
    address.city = city;
    address.province = province;
    address.country = country;

    return address;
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
