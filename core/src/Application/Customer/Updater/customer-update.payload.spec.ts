import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  CustomerUpdateInput,
  CustomerUpdatePayload,
} from '@/Application/Customer/Updater/customer-update.payload';

describe('CustomerUpdatePayload', () => {
  it('should create', () => {
    const loader = new FixturePayload<CustomerUpdateInput>();
    const data = loader.load('customer-update');

    const payload = new CustomerUpdatePayload(data);

    expect(payload.getName()).toBe('John');
    expect(payload.getSurname()).toBe('Doe');
    expect(payload.getVatNumber()).toBe('12345667A');
    expect(payload.isActive()).toBeTruthy();

    const contact = payload.getContact();
    expect(contact.getEmail()).toBe('johndoe@gmail.com');
    expect(contact.getPhone1()).toBe('+1234567890');
    expect(contact.getPhone2()).toBe('+0987654321');

    const address = payload.getAddress();
    expect(address.getStreet()).toBe('123 Main Street');
    expect(address.getPostalCode()).toBe('12345');
    expect(address.getCity()).toBe('Anytown');
    expect(address.getCountry()).toBe('EEUU');
    expect(address.getProvince()).toBe('Alaska');
  });
});
