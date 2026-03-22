import { Editorial } from '@/Domain/Editorial/editorial';
import { BaseMother } from './Base/base-mother';
import { AddressMother } from './address.mother';
import { EnterpriseContactMother } from './enterprise-contact.mother';

interface EditorialValues {
  name: string;
  comercialName: string;
  contact: ReturnType<typeof EnterpriseContactMother.anaya>;
  address: ReturnType<typeof AddressMother.anytown>;
  createdBy: string;
}

const ANAYA = {
  name: 'Anaya',
  comercialName: 'Anaya Inc.',
  contact: EnterpriseContactMother.anaya,
  address: AddressMother.anytown,
  createdBy: 'test',
};

type EditorialFixture = typeof ANAYA;

export class EditorialMother extends BaseMother {
  static anaya(this: void, overrides?: Partial<EditorialValues>): Editorial {
    return EditorialMother.create(ANAYA, overrides);
  }

  protected static create(
    values: EditorialFixture,
    overrides?: Partial<EditorialValues>,
  ) {
    const fields: EditorialValues = EditorialMother.merge<
      EditorialFixture,
      EditorialValues
    >(values, overrides);

    return Editorial.create(
      fields.name,
      fields.comercialName,
      fields.contact,
      fields.address,
      fields.createdBy,
    );
  }
}
