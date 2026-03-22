import { DomainEvent } from '@/Domain/Bus/domain.event';
import { DomainRoute } from '@/Domain/Bus/domain-route';

export const BORROW_PENALTY_ACTION = 'borrow.penalty';

export class BorrowPenaltyEvent extends DomainEvent {
  constructor() {
    super(BORROW_PENALTY_ACTION, 'borrow', DomainRoute.Library);
  }
}
