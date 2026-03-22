import { Inject } from '@nestjs/common';
import { Purchase } from '@/Domain/Purchase/purchase';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { BookRepository } from '@/Domain/Book/book.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';
import { PurchaseUpdatePayload } from '@/Application/Purchase/Updater/purchase-update.payload';
import { PurchaseMakeable } from '@/Application/Purchase/Creator/purchase-makeable';
import { PurchaseUpdatedEvent } from '@/Application/Purchase/Updater/purchase-updated.event';

export class PurchaseUpdate extends PurchaseMakeable {
  constructor(
    @Inject(PurchaseRepository) private repoPurchase: PurchaseRepository,
    @Inject(PurchaseLineRepository)
    repoPurchaseLine: PurchaseLineRepository,
    @Inject(ProviderRepository) repoProvider: ProviderRepository,
    @Inject(BookRepository) repoBook: BookRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
    @Inject(DomainBus) private bus: DomainBus,
  ) {
    super(repoBook, repoProvider, repoPurchaseLine);
  }

  async dispatch(
    purchaseId: string,
    payload: PurchaseUpdatePayload,
  ): Promise<Purchase> {
    const purchase = await this.repoPurchase.obtainById(purchaseId);
    if (null === purchase) {
      throw new PurchaseNotFoundError();
    }

    await this.check(payload);

    const provider = await this.findProvider(payload.getProviderId());
    const invoice = this.makeInvoice(payload.getInvoice());
    const user = this.repoUser.obtainUser();

    purchase.modify(provider, payload.getPurchasedAt()!, invoice, user.name);

    const currentLines =
      await this.repoPurchaseLine.obtainByPurchase(purchaseId);
    await this.manageLines(purchase, payload.getLines(), currentLines);

    await this.repoPurchase.save(purchase);

    const books = this.getBookList();
    const event = new PurchaseUpdatedEvent(purchase, books);
    this.bus.dispatch(event);

    return purchase;
  }
}
