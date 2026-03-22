import { Provider } from '@/Domain/Provider/provider';
import { BaseMother } from './Base/base-mother';
import { EnterpriseContactMother } from './enterprise-contact.mother';
import { AddressMother } from './address.mother';

interface ProviderValues {
  name: string;
  comercialName: string;
  contact: ReturnType<typeof EnterpriseContactMother.amazon>;
  address: ReturnType<typeof AddressMother.anytown>;
  vatNumber: string;
  createdBy: string;
}

const AMAZON = {
  name: 'Amazon',
  comercialName: 'Amazon, Inc.',
  contact: EnterpriseContactMother.amazon,
  address: AddressMother.anytown,
  vatNumber: 'B36565656',
  createdBy: 'test',
};

const BEST_BUY = {
  name: 'Best Buy',
  comercialName: 'Best Buy Co., Inc.',
  contact: EnterpriseContactMother.bestBuy,
  address: AddressMother.anytown,
  vatNumber: 'B36565656',
  createdBy: 'test',
};

export type ProviderFixture = typeof AMAZON;

export class ProviderMother extends BaseMother {
  static amazon(this: void, overrides?: Partial<ProviderValues>): Provider {
    return ProviderMother.create(AMAZON, overrides);
  }

  static bestBuy(this: void, overrides?: Partial<ProviderValues>): Provider {
    return ProviderMother.create(BEST_BUY, overrides);
  }

  protected static create(
    values: ProviderFixture,
    overrides?: Partial<ProviderValues>,
  ): Provider {
    const fields: ProviderValues = ProviderMother.merge(values, overrides);

    return Provider.create(
      fields.name,
      fields.comercialName,
      fields.contact,
      fields.address,
      fields.vatNumber,
      fields.createdBy,
    );
  }
}
