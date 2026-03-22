import { DomainEvent } from '@/Domain/Bus/domain.event';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { DomainRoute } from '@/Domain/Bus/domain-route';

export const BOOK_INVENTORY_ACTION = 'book.inventory';

export class BookInventoryEvent extends DomainEvent {
  constructor(private descriptor: BookDescriptor) {
    super(BOOK_INVENTORY_ACTION, 'book', DomainRoute.Library);
  }

  getDescriptor(): BookDescriptor {
    return this.descriptor;
  }
}
