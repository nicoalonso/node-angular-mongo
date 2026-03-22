import { BaseMother } from './Base/base-mother';
import { ContactInfo } from '@/Domain/Customer/contact-info';

interface ContactInfoValues {
  email: string;
  phone1: string;
  phone2: string;
}

const DOE_CONTACT_INFO = {
  email: 'johndoe@gmail.com',
  phone1: '+1234567890',
  phone2: '+0987654321',
};

type ContactInfoFixture = typeof DOE_CONTACT_INFO;

export class ContactInfoMother extends BaseMother {
  static doe(this: void, overrides?: Partial<ContactInfoValues>): ContactInfo {
    return ContactInfoMother.create(DOE_CONTACT_INFO, overrides);
  }

  protected static create(
    values: ContactInfoFixture,
    overrides?: Partial<ContactInfoValues>,
  ): ContactInfo {
    const fields = ContactInfoMother.merge(values, overrides);

    return ContactInfo.create(fields.email, fields.phone1, fields.phone2);
  }
}
