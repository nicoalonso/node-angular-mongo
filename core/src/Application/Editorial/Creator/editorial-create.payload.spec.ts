import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  EditorialCreateInput,
  EditorialCreatePayload,
} from '@/Application/Editorial/Creator/editorial-create.payload';

describe('EditorialCreatePayload', () => {
  it('should create', () => {
    const loader = new FixturePayload<EditorialCreateInput>();
    const data = loader.load('editorial');

    const payload = new EditorialCreatePayload(data);

    expect(payload.getName()).toBe(data.name);
    expect(payload.getComercialName()).toBe(data.comercialName);

    expect(payload.getContact().getEmail()).toBe(data.contact.email);
    expect(payload.getContact().getWebsite()).toBe(data.contact.website);
    expect(payload.getContact().getPhone1()).toBe(data.contact.phone1);
    expect(payload.getContact().getPhone2()).toBe(data.contact.phone2);

    expect(payload.getAddress().getStreet()).toBe(data.address.street);
    expect(payload.getAddress().getPostalCode()).toBe(data.address.postalCode);
    expect(payload.getAddress().getCity()).toBe(data.address.city);
    expect(payload.getAddress().getProvince()).toBe(data.address.province);
    expect(payload.getAddress().getCountry()).toBe(data.address.country);
  });
});
