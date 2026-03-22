import { Address } from '@/Domain/Common/address';
import { BaseMother } from './Base/base-mother';

interface AddressValues {
  street: string;
  postalCode: string;
  city: string;
  province: string;
  country: string;
}

const ANYTOWN = {
  street: '123 Main Street',
  postalCode: '12345',
  city: 'Anytown',
  province: 'Alaska',
  country: 'EEUU',
};

type AddressFixture = typeof ANYTOWN;

export class AddressMother extends BaseMother {
  static anytown(this: void, overrides?: Partial<AddressValues>): Address {
    return AddressMother.create(ANYTOWN, overrides);
  }

  protected static create(
    values: AddressFixture,
    overrides?: Partial<AddressValues>,
  ): Address {
    const fields: AddressValues = AddressMother.merge<AddressValues>(
      values,
      overrides,
    );

    return Address.create(
      fields.street,
      fields.postalCode,
      fields.city,
      fields.province,
      fields.country,
    );
  }
}
