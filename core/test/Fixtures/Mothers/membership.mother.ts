import { BaseMother } from './Base/base-mother';
import { Membership } from '@/Domain/Customer/membership';

interface MembershipValues {
  number: string;
}

const ACTIVE = {
  number: 'SN00025',
};

type MembershipFixture = typeof ACTIVE;

export class MembershipMother extends BaseMother {
  static active(this: void, overrides?: Partial<MembershipValues>): Membership {
    return MembershipMother.create(ACTIVE, overrides);
  }

  protected static create(
    values: MembershipFixture,
    overrides?: Partial<MembershipValues>,
  ): Membership {
    const fields: MembershipValues = MembershipMother.merge(values, overrides);

    return Membership.create(fields.number);
  }
}
