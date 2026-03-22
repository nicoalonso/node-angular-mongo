import { DomainEvent } from '@/Domain/Bus/domain.event';
import { DomainRoute } from '@/Domain/Bus/domain-route';

class DummyEvent extends DomainEvent {
  constructor() {
    super('dummy-action', 'dummy-type');
  }
}

describe('DomainEvent', () => {
  it('should run when change route', () => {
    const event = new DummyEvent();

    expect(event.action).toBe('dummy-action');
    expect(event.type).toBe('dummy-type');
    expect(event.route).toBe(DomainRoute.None);

    event.changeRoute(DomainRoute.Library);

    expect(event.route).toBe(DomainRoute.Library);
  });
});
