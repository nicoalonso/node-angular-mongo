import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { LoggerStub } from '../../../../test/Doubles/Infrastructure/Logger/logger-stub';
import { BorrowPenalty } from '@/Application/Borrow/Sanctioner/borrow-penalty';
import { BorrowPenaltyHandler } from '@/Application/Borrow/Sanctioner/borrow-penalty.handler';
import { Ref } from '../../../../test/Fixtures/ref';
import { BorrowPenaltyEvent } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';

describe('BorrowPenaltyHandler', () => {
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let logger: LoggerStub;
  let handler: BorrowPenaltyHandler;

  beforeEach(() => {
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow);
    logger = new LoggerStub();
    const sanctioner = new BorrowPenalty(repoBorrow, repoBorrowLine, logger);
    handler = new BorrowPenaltyHandler(sanctioner, logger);
  });

  it('should handle borrow penalty event successfully', async () => {
    const borrow = repoBorrow.attach(Ref.BorrowJohnDoe)!;
    const line = repoBorrowLine.attach(Ref.BorrowLineJohnQuijote)!;

    // Set due date in the past to trigger penalty
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() - 16);
    Reflect.defineProperty(borrow, 'dueDate', { value: dueDate });

    const event = new BorrowPenaltyEvent();
    await handler.handleBorrowPenalty(event);

    expect(borrow.hasPenalty()).toBeTruthy();
    expect(line.hasPenalty()).toBeTruthy();
    expect(borrow.getPenaltyAmount()).toBeGreaterThanOrEqual(10);
    expect(line.getPenaltyAmount()).toBeGreaterThanOrEqual(10);
    expect(repoBorrow.stored).not.toBeNull();
    expect(repoBorrowLine.stored).not.toBeNull();
    expect(logger.error).not.toHaveBeenCalled();
  });
});
