import { match } from 'ts-pattern';
import { Injectable } from '@nestjs/common';
import { Valet } from '@/Domain/Identity/valet';
import { DomainEvent } from '@/Domain/Bus/domain.event';
import {
  BOOK_INVENTORY_ACTION,
  BookInventoryEvent,
} from '@/Application/Book/Inventory/book-inventory.event';
import { BORROW_PENALTY_ACTION } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';
import { Message } from '@/Infrastructure/Serializer/message';
import { BookInventorySerializer } from '@/Infrastructure/Serializer/Book/book-inventory.serializer';
import { BorrowPenaltySerializer } from '@/Infrastructure/Serializer/Borrow/borrow-penalty.serializer';

@Injectable()
export class LibrarySerializer {
  encode(event: DomainEvent): Message {
    return match(event.action)
      .with(BOOK_INVENTORY_ACTION, () =>
        BookInventorySerializer.encode(event as BookInventoryEvent),
      )
      .with(BORROW_PENALTY_ACTION, () => BorrowPenaltySerializer.encode(event))
      .otherwise(() => {
        throw new Error(`Unknown event action: ${event.action}`);
      });
  }

  decode(data: Partial<Message>): DomainEvent | null {
    const valet = new Valet();
    const action = valet.toString(data.action, 'unknown')!;

    return match(action)
      .with(BOOK_INVENTORY_ACTION, () =>
        BookInventorySerializer.decode(data, valet),
      )
      .with(BORROW_PENALTY_ACTION, () => BorrowPenaltySerializer.decode())
      .otherwise(() => null);
  }
}
