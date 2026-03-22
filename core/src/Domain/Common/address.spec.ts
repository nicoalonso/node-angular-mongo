import { Address } from '@/Domain/Common/address';

describe('Address', () => {
  it('should create an address', () => {
    const address = Address.create(
      '123 Main Street',
      '12345',
      'Anytown',
      'Alaska',
      'EEUU',
    );

    expect(address.getStreet()).toBe('123 Main Street');
    expect(address.getPostalCode()).toBe('12345');
    expect(address.getCity()).toBe('Anytown');
    expect(address.getProvince()).toBe('Alaska');
    expect(address.getCountry()).toBe('EEUU');
  });
});
