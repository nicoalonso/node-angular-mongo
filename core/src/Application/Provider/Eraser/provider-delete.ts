import { Inject } from '@nestjs/common';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { ProviderAssociatedError } from '@/Application/Provider/Eraser/provider-associated.error';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';

export class ProviderDelete {
  constructor(
    @Inject(ProviderRepository) private repoProvider: ProviderRepository,
    @Inject(PurchaseRepository) private repoPurchase: PurchaseRepository,
  ) {}

  async dispatch(providerId: string): Promise<void> {
    const provider = await this.repoProvider.obtainById(providerId);
    if (null === provider) {
      throw new ProviderNotFoundError();
    }

    const purchases = await this.repoPurchase.obtainByProvider(providerId, 1);
    if (!purchases.isEmpty()) {
      throw new ProviderAssociatedError();
    }

    await this.repoProvider.remove(provider.getId());
  }
}
