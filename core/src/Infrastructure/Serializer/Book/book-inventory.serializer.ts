import { BookInventoryEvent } from '@/Application/Book/Inventory/book-inventory.event';
import { Message } from '@/Infrastructure/Serializer/message';
import { Valet } from '@/Domain/Identity/valet';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';

interface BookDataMessage {
  id: string;
  title: string;
  isbn: string;
}

interface BookInventoryMessage extends Message {
  book: BookDataMessage;
}

export class BookInventorySerializer {
  static encode(message: BookInventoryEvent): BookInventoryMessage {
    return {
      action: message.action,
      type: message.type,
      book: {
        id: message.getDescriptor().getId(),
        title: message.getDescriptor().getTitle(),
        isbn: message.getDescriptor().getIsbn(),
      },
    };
  }

  static decode(
    data: Partial<BookInventoryMessage>,
    valet: Valet,
  ): BookInventoryEvent {
    const book = valet.toObject<BookDataMessage>(data.book)!;

    const descriptor = BookDescriptor.create(
      valet.toString(book.id)!,
      valet.toString(book.title)!,
      valet.toString(book.isbn)!,
    );

    return new BookInventoryEvent(descriptor);
  }
}
