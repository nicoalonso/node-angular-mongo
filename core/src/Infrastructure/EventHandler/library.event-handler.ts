// istanbul ignore file
import { Controller, Inject, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DomainEvent } from '@/Domain/Bus/domain.event';
import { DomainRoute } from '@/Domain/Bus/domain-route';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { LibrarySerializer } from '@/Infrastructure/Serializer/library-serializer';

@Controller()
export class LibraryEventHandler {
  private logger: Logger;

  constructor(
    @Inject(DomainBus) private bus: DomainBus,
    private serializer: LibrarySerializer,
  ) {
    this.logger = new Logger('LibraryEventHandler');
  }

  @MessagePattern('app.library')
  handle(@Payload() data: Partial<DomainEvent>): void {
    const event = this.serializer.decode(data);

    if (!event) {
      this.logger.error('Failed to decode event:', data);
      return;
    }

    // Change route for send using EventEmitter
    event.changeRoute(DomainRoute.None);
    this.logger.log(
      `Received event: ${event.constructor.name} with action: ${event.action}`,
    );

    this.bus.dispatch(event);
  }
}
