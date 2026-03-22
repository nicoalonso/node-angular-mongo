import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import {
  BOOK_INVENTORY_ACTION,
  BookInventoryEvent,
} from '@/Application/Book/Inventory/book-inventory.event';

describe('BookInventoryEvent', () => {
  it('should run when create', () => {
    const book = BookMother.romeoAndJuliet();
    const event = new BookInventoryEvent(book.getDescriptor());

    expect(event.action).toEqual(BOOK_INVENTORY_ACTION);
    expect(event.type).toEqual('book');
    expect(event.getDescriptor()).toEqual(book.getDescriptor());
  });
});
