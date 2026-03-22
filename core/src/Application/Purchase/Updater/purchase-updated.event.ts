import { DomainEvent } from '@/Domain/Bus/domain.event';
import { Purchase } from '@/Domain/Purchase/purchase';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';

export class PurchaseUpdatedEvent extends DomainEvent {
  constructor(
    private purchase: Purchase,
    private books: BookDescriptor[],
  ) {
    super('purchase.updated', 'purchase');
  }

  getPurchase(): Purchase {
    return this.purchase;
  }

  getBooks(): BookDescriptor[] {
    return this.books;
  }
}
