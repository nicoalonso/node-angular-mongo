// istanbul ignore file
import { match } from 'ts-pattern';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ClientProxy } from '@nestjs/microservices';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { DomainEvent } from '@/Domain/Bus/domain.event';
import { DomainRoute } from '@/Domain/Bus/domain-route';
import { LibrarySerializer } from '@/Infrastructure/Serializer/library-serializer';

@Injectable()
export class LibraryDomainBus implements DomainBus {
  private log: Logger;

  constructor(
    private eventEmitter: EventEmitter2,
    @Inject('RABBITMQ_SERVICE') private client: ClientProxy,
    private serializer: LibrarySerializer,
  ) {
    this.log = new Logger('bus');
  }

  dispatch(event: DomainEvent): void {
    // if Route is None, so use eventEmitter
    match(event.route)
      .with(DomainRoute.None, () => this.emit(event))
      .otherwise(() => this.publish(event));
  }

  private emit(event: DomainEvent): void {
    this.log.log(`Dispatch event: ${event.action}`);
    this.eventEmitter.emit(event.action, event);
  }

  private publish(event: DomainEvent): void {
    this.log.log(`Publish event: ${event.action} to route: ${event.route}`);

    const payload = this.serializer.encode(event);

    this.client.emit(event.route, payload).subscribe({
      next: () => {
        this.log.log(`Event send ${event.action} to route: ${event.route}`);
      },
      error: (err) => {
        this.log.error(err);
      },
    });
  }
}
