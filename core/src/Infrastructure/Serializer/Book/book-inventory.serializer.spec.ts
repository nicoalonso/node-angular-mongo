import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { BookInventoryEvent } from '@/Application/Book/Inventory/book-inventory.event';
import { BookInventorySerializer } from '@/Infrastructure/Serializer/Book/book-inventory.serializer';
import { Valet } from '@/Domain/Identity/valet';

describe('BookInventorySerializer', () => {
  it('should encode', () => {
    const book = BookMother.romeoAndJuliet();
    const event = new BookInventoryEvent(book.getDescriptor());

    const message = BookInventorySerializer.encode(event);

    expect(message).toEqual({
      action: event.action,
      type: event.type,
      book: {
        id: book.getDescriptor().getId(),
        title: book.getDescriptor().getTitle(),
        isbn: book.getDescriptor().getIsbn(),
      },
    });
  });

  it('should decode', () => {
    const message = {
      action: 'book.inventory',
      type: 'book',
      book: {
        id: '152c1ece-25ac-4b9b-89f2-f1772f0beafb',
        title: 'Romeo and Juliet',
        isbn: '978-1234567890',
      },
    };

    const valet = new Valet();
    const event = BookInventorySerializer.decode(message, valet);

    expect(event).toBeInstanceOf(BookInventoryEvent);
    expect(event.getDescriptor().getId()).toBe(message.book.id);
    expect(event.getDescriptor().getTitle()).toBe(message.book.title);
    expect(event.getDescriptor().getIsbn()).toBe(message.book.isbn);
  });
});
