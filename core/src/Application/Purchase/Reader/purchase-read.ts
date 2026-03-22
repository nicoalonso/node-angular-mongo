import { Inject } from '@nestjs/common';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';
import {
  PurchaseDecorator,
  PurchaseDecoratorBuilder,
} from '@/Application/Purchase/Reader/purchase-decorator';

export class PurchaseRead {
  constructor(
    @Inject(PurchaseRepository) private repoPurchase: PurchaseRepository,
    @Inject(PurchaseLineRepository)
    private repoPurchaseLine: PurchaseLineRepository,
  ) {}

  async dispatch(purchaseId: string): Promise<PurchaseDecorator> {
    const purchase = await this.repoPurchase.obtainById(purchaseId);
    if (null === purchase) {
      throw new PurchaseNotFoundError();
    }

    const lines = await this.repoPurchaseLine.obtainByPurchase(purchaseId);

    return PurchaseDecoratorBuilder.make(purchase, lines);
  }
}
