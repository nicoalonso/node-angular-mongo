import { Customer } from '@/Domain/Customer/customer';
import { BaseMother } from './Base/base-mother';
import { MembershipMother } from './membership.mother';
import { ContactInfoMother } from './contact-info.mother';
import { AddressMother } from './address.mother';

interface CustomerValues {
  name: string;
  surname: string;
  membership: ReturnType<typeof MembershipMother.active>;
  contact: ReturnType<typeof ContactInfoMother.doe>;
  address: ReturnType<typeof AddressMother.anytown>;
  vatNumber: string;
  createdBy: string;
}

const JOHN_DOE = {
  name: 'John',
  surname: 'Doe',
  membership: MembershipMother.active,
  contact: ContactInfoMother.doe,
  address: AddressMother.anytown,
  vatNumber: '12345667A',
  createdBy: 'test',
};

type CustomerFixture = typeof JOHN_DOE;

export class CustomerMother extends BaseMother {
  static johnDoe(this: void, overrides?: Partial<CustomerValues>) {
    return CustomerMother.create(JOHN_DOE, overrides);
  }

  protected static create(
    values: CustomerFixture,
    overrides?: Partial<CustomerValues>,
  ): Customer {
    const fields: CustomerValues = CustomerMother.merge(values, overrides);

    return Customer.create(
      fields.name,
      fields.surname,
      fields.membership,
      fields.contact,
      fields.address,
      fields.vatNumber,
      fields.createdBy,
    );
  }
}
