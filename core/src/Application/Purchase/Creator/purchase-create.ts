import { Purchase } from '@/Domain/Purchase/purchase';
import { PurchaseCreatePayload } from '@/Application/Purchase/Creator/purchase-create.payload';
import { PurchaseMakeable } from '@/Application/Purchase/Creator/purchase-makeable';
import { Inject } from '@nestjs/common';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { BookRepository } from '@/Domain/Book/book.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { PurchaseAlreadyExistsError } from '@/Domain/Purchase/Exception/purchase-already-exists.error';
import { PurchaseCreatedEvent } from '@/Application/Purchase/Creator/purchase-create.event';
import { DomainBus } from '@/Domain/Bus/domain-bus';

export class PurchaseCreate extends PurchaseMakeable {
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

  async dispatch(payload: PurchaseCreatePayload): Promise<Purchase> {
    await this.check(payload);
    await this.checkAlreadyExists(payload);

    const provider = await this.findProvider(payload.getProviderId());
    const invoice = this.makeInvoice(payload.getInvoice());
    const user = this.repoUser.obtainUser();

    const purchase = Purchase.create(
      provider,
      payload.getPurchasedAt()!,
      invoice,
      user.name,
    );
    await this.repoPurchase.save(purchase);

    await this.manageLines(purchase, payload.getLines());

    const books = this.getBookList();
    const event = new PurchaseCreatedEvent(purchase, books);
    this.bus.dispatch(event);

    return purchase;
  }

  private async checkAlreadyExists(payload: PurchaseCreatePayload) {
    const purchase = await this.repoPurchase.obtainByProviderAndNumber(
      payload.getProviderId(),
      payload.getInvoice().getNumber(),
    );
    if (null !== purchase) {
      throw new PurchaseAlreadyExistsError();
    }
  }
}
