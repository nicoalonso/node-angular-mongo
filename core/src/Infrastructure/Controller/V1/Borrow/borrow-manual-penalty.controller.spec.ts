import {
  assertDispatch,
  DomainBusStub,
} from '../../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { BorrowManualPenaltyController } from '@/Infrastructure/Controller/V1/Borrow/borrow-manual-penalty.controller';
import { BORROW_PENALTY_ACTION } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';

describe('BorrowManualPenaltyController', () => {
  it('should run', () => {
    const bus = new DomainBusStub();
    const controller = new BorrowManualPenaltyController(bus);

    controller.manualPenalty();

    assertDispatch(bus, BORROW_PENALTY_ACTION);
  });
});
