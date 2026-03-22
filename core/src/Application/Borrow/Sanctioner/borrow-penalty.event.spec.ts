import {
  BORROW_PENALTY_ACTION,
  BorrowPenaltyEvent,
} from '@/Application/Borrow/Sanctioner/borrow-penalty.event';
import { DomainRoute } from '@/Domain/Bus/domain-route';

describe('BorrowPenaltyEvent', () => {
  it('should create', () => {
    const event = new BorrowPenaltyEvent();

    expect(event.action).toBe(BORROW_PENALTY_ACTION);
    expect(event.type).toBe('borrow');
    expect(event.route).toBe(DomainRoute.Library);
  });
});
