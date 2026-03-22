import { EntityRepositoryStub } from './entity.repository-stub';
import { Provider } from '@/Domain/Provider/provider';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { ProviderMother } from '../../../Fixtures/Mothers/provider.mother';
import { Ref } from '../../../Fixtures/ref';

export class ProviderRepositoryStub
  extends EntityRepositoryStub<Provider>
  implements ProviderRepository
{
  constructor() {
    super();
  }

  obtainByName(name: string): Promise<Provider | null> {
    this.queryFilter = name;
    return Promise.resolve(this.read);
  }

  protected makeFixtures(): void {
    const amazon = ProviderMother.amazon();
    this.addFixture(Ref.ProviderAmazon, amazon);

    const bestBuy = ProviderMother.bestBuy();
    this.addFixture(Ref.ProviderBestBuy, bestBuy);
  }
}
