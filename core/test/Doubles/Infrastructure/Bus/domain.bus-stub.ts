import { DomainBus } from '@/Domain/Bus/domain-bus';
import { Collection } from '@/Domain/Identity/collection';
import { DomainEvent } from '@/Domain/Bus/domain.event';

export class DomainBusStub implements DomainBus {
  public events: Collection<DomainEvent>;
  public lastEvent: DomainEvent | null;
  //
  public exception: Error | null = null;

  constructor() {
    this.events = new Collection<DomainEvent>();
    this.lastEvent = null;
  }

  dispatch(event: DomainEvent): void {
    this.throwError();

    this.events.add(event);
    this.lastEvent = event;
  }

  error(exception: Error | string): void {
    if (typeof exception === 'string') {
      this.exception = new Error(exception);
    } else {
      this.exception = exception;
    }
  }

  protected throwError(): void {
    if (this.exception) {
      throw this.exception;
    }
  }
}

export const assertDispatch = (
  bus: DomainBusStub,
  eventAction: string,
): void => {
  const eventExists = bus.events.exists(
    (e: DomainEvent) => e.action == eventAction,
  );
  expect(eventExists).toBeTruthy();
};

export const assertNotDispatch = (
  bus: DomainBusStub,
  eventAction: string,
): void => {
  const eventExists = bus.events.exists(
    (e: DomainEvent) => e.action == eventAction,
  );
  expect(eventExists).toBeFalsy();
};
