import { Inject, Injectable } from '@nestjs/common';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { BookInventoryEvent } from '@/Application/Book/Inventory/book-inventory.event';

@Injectable()
export class PurchaseSupply {
  constructor(@Inject(DomainBus) private bus: DomainBus) {}

  dispatch(books: BookDescriptor[]): void {
    for (const book of books) {
      const event = new BookInventoryEvent(book);
      this.bus.dispatch(event);
    }
  }
}
