import { BookMother } from '../../../test/Fixtures/Mothers/book.mother';
import { BookInventoryEvent } from '@/Application/Book/Inventory/book-inventory.event';
import { LibrarySerializer } from '@/Infrastructure/Serializer/library-serializer';
import { BorrowPenaltyEvent } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';
import { DomainEvent } from '@/Domain/Bus/domain.event';

class WrongEvent extends DomainEvent {
  constructor() {
    super('wrong.action', 'wrong');
  }
}

describe('LibrarySerializer', () => {
  let serializer: LibrarySerializer;

  beforeEach(() => {
    serializer = new LibrarySerializer();
  });

  it('should run when encode book inventory', () => {
    const book = BookMother.romeoAndJuliet();
    const event = new BookInventoryEvent(book.getDescriptor());

    const message = serializer.encode(event);

    expect(message.action).toEqual('book.inventory');
  });

  it('should run when encode borrow penalty', () => {
    const event = new BorrowPenaltyEvent();

    const message = serializer.encode(event);

    expect(message.action).toEqual('borrow.penalty');
  });

  it('should fail when wrong message', () => {
    const event = new WrongEvent();

    expect(() => {
      serializer.encode(event);
    }).toThrow(Error);
  });

  it('should decode book inventory', () => {
    const message = {
      action: 'book.inventory',
      type: 'book',
      book: {
        id: '152c1ece-25ac-4b9b-89f2-f1772f0beafb',
        title: 'Romeo and Juliet',
        isbn: '978-1234567890',
      },
    };

    const event = serializer.decode(message);

    expect(event).toBeInstanceOf(BookInventoryEvent);
  });

  it('should decode borrow penalty', () => {
    const message = {
      action: 'borrow.penalty',
      type: 'borrow',
    };

    const event = serializer.decode(message);

    expect(event).toBeInstanceOf(BorrowPenaltyEvent);
  });

  it('should fail when decode', () => {
    const message = {
      action: 'wrong.action',
      type: 'wrong',
    };

    const event = serializer.decode(message);

    expect(event).toBeNull();
  });
});
