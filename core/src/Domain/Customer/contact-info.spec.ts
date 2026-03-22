import { ContactInfo } from '@/Domain/Customer/contact-info';

describe('ContactInfo', () => {
  it('should create', () => {
    const contact = ContactInfo.create(
      'jdoe@gmail.com',
      '+34 123456789',
      '+34 987654321',
    );

    expect(contact.getEmail()).toBe('jdoe@gmail.com');
    expect(contact.getPhone1()).toBe('+34 123456789');
    expect(contact.getPhone2()).toBe('+34 987654321');
  });
});
