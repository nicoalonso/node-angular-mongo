import { EntityRepositoryStub } from './entity.repository-stub';
import { Purchase, PurchaseCollection } from '@/Domain/Purchase/purchase';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { ProviderRepositoryStub } from './provider.repository-stub';
import { Ref } from '../../../Fixtures/ref';
import { PurchaseMother } from '../../../Fixtures/Mothers/purchase.mother';

export class PurchaseRepositoryStub
  extends EntityRepositoryStub<Purchase>
  implements PurchaseRepository
{
  constructor(private repoProvider?: ProviderRepositoryStub) {
    super();
  }

  obtainByProviderAndNumber(
    providerId: string,
    invoiceNumber: string,
  ): Promise<Purchase | null> {
    this.queryFilter = `${providerId}:${invoiceNumber}`;
    return Promise.resolve(this.read);
  }

  obtainByProvider(
    providerId: string,
    limit?: number,
  ): Promise<PurchaseCollection> {
    this.queryFilter = `${providerId}:${limit}`;
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const amazon = this.repoProvider?.get(Ref.ProviderAmazon);
    const bestBuy = this.repoProvider?.get(Ref.ProviderBestBuy);

    const purchaseAmazonInv1 = PurchaseMother.amazonInv1({ provider: amazon });
    this.addFixture(Ref.PurchaseAmazonInv1, purchaseAmazonInv1);

    const purchaseBestBuyInv2 = PurchaseMother.bestBuyInv2({
      provider: bestBuy,
    });
    this.addFixture(Ref.PurchaseBestBuyInv2, purchaseBestBuyInv2);
  }
}
