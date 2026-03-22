import { DomainEvent } from '@/Domain/Bus/domain.event';
import { Sale } from '@/Domain/Sale/sale';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';

export class SaleCreatedEvent extends DomainEvent {
  constructor(
    private sale: Sale,
    private books: BookDescriptor[],
  ) {
    super('sale.created', 'sale');
  }

  getSale(): Sale {
    return this.sale;
  }

  getBooks(): BookDescriptor[] {
    return this.books;
  }
}
