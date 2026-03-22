import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  CustomerCreateInput,
  CustomerCreatePayload,
} from '@/Application/Customer/Creator/customer-create.payload';

describe('CustomerCreatePayload', () => {
  it('should create', () => {
    const loader = new FixturePayload<CustomerCreateInput>();
    const data = loader.load('customer-create');

    const payload = new CustomerCreatePayload(data);

    expect(payload.getName()).toBe(data.name);
    expect(payload.getSurname()).toBe(data.surname);
    expect(payload.getVatNumber()).toBe(data.vatNumber);

    const contact = payload.getContact();
    expect(contact.getEmail()).toBe(data.contact.email);
    expect(contact.getPhone1()).toBe(data.contact.phone1);
    expect(contact.getPhone2()).toBe(data.contact.phone2);

    const address = payload.getAddress();
    expect(address.getStreet()).toBe(data.address.street);
    expect(address.getPostalCode()).toBe(data.address.postalCode);
    expect(address.getCity()).toBe(data.address.city);
    expect(address.getProvince()).toBe(data.address.province);
    expect(address.getCountry()).toBe(data.address.country);
  });
});
