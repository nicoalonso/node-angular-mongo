import { Inject, Injectable, type LoggerService } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { BookInventory } from '@/Application/Book/Inventory/book-inventory';
import { BookInventoryEvent } from '@/Application/Book/Inventory/book-inventory.event';

@Injectable()
export class BookInventoryHandler {
  constructor(
    private inventory: BookInventory,
    @Inject('LOGGER') private readonly logger: LoggerService,
  ) {}

  @OnEvent('book.inventory')
  async handleInventory(event: BookInventoryEvent): Promise<void> {
    try {
      await this.inventory.dispatch(event.getDescriptor());
    } catch (e) {
      const error = e as Error;
      const message = `Error while dispatching book inventory event for book ${event.getDescriptor().getId()}: ${error.message}`;
      this.logger.error(message);
    }
  }
}
