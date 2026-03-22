import { DomainEvent } from '@/Domain/Bus/domain.event';
import { Purchase } from '@/Domain/Purchase/purchase';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';

export class PurchaseCreatedEvent extends DomainEvent {
  constructor(
    private purchase: Purchase,
    private books: BookDescriptor[],
  ) {
    super('purchase.created', 'purchase');
  }

  getPurchase(): Purchase {
    return this.purchase;
  }

  getBooks(): BookDescriptor[] {
    return this.books;
  }
}
