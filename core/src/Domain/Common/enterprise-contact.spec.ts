import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';

describe('EnterpriseContact', () => {
  it('should create', () => {
    const contact = EnterpriseContact.create(
      'jdoe@gmail.com',
      'www.jdoe.com',
      '123456789',
      '987654321',
    );

    expect(contact.getEmail()).toBe('jdoe@gmail.com');
    expect(contact.getWebsite()).toBe('www.jdoe.com');
    expect(contact.getPhone1()).toBe('123456789');
    expect(contact.getPhone2()).toBe('987654321');
  });
});
