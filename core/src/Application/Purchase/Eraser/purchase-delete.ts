import { Inject } from '@nestjs/common';
import { PurchaseLine } from '@/Domain/Purchase/purchase-line';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { PurchaseDeletedEvent } from '@/Application/Purchase/Eraser/purchase-deleted.event';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';

export class PurchaseDelete {
  constructor(
    @Inject(PurchaseRepository) private repoPurchase: PurchaseRepository,
    @Inject(PurchaseLineRepository)
    private repoPurchaseLine: PurchaseLineRepository,
    @Inject(DomainBus) private bus: DomainBus,
  ) {}

  async dispatch(purchaseId: string): Promise<void> {
    const purchase = await this.repoPurchase.obtainById(purchaseId);
    if (null === purchase) {
      throw new PurchaseNotFoundError();
    }

    const lines = await this.repoPurchaseLine.obtainByPurchase(
      purchase.getId(),
    );

    await this.repoPurchase.remove(purchase.getId());
    for (const line of lines) {
      await this.repoPurchaseLine.remove(line.getId());
    }

    const books = lines.toArray().map((line: PurchaseLine) => line.getBook());
    const event = new PurchaseDeletedEvent(purchase, books);
    this.bus.dispatch(event);
  }
}
