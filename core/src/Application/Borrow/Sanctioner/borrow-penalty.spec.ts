import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { LoggerStub } from '../../../../test/Doubles/Infrastructure/Logger/logger-stub';
import { BorrowPenalty } from '@/Application/Borrow/Sanctioner/borrow-penalty';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BorrowPenalty', () => {
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let logger: LoggerStub;
  let sanctioner: BorrowPenalty;

  beforeEach(() => {
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow);
    logger = new LoggerStub();
    sanctioner = new BorrowPenalty(repoBorrow, repoBorrowLine, logger);
  });

  it('should fail when borrow line not found', async () => {
    const borrow = repoBorrow.attach(Ref.BorrowJohnDoe)!;

    // Set due date in the past to trigger penalty
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() - 16);
    Reflect.defineProperty(borrow, 'dueDate', { value: dueDate });

    const count = await sanctioner.dispatch();

    expect(count).toBe(0);
    expect(repoBorrow.stored).toBeNull();
    expect(repoBorrowLine.stored).toBeNull();
    expect(logger.error).toHaveBeenCalledTimes(1);
  });

  it('should run when found penalties', async () => {
    const borrow = repoBorrow.attach(Ref.BorrowJohnDoe)!;
    const line = repoBorrowLine.attach(Ref.BorrowLineJohnQuijote)!;

    // Set due date in the past to trigger penalty
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() - 16);
    Reflect.defineProperty(borrow, 'dueDate', { value: dueDate });

    const count = await sanctioner.dispatch();

    expect(count).toBe(1);
    expect(borrow.hasPenalty()).toBeTruthy();
    expect(borrow.getPenaltyAmount()).toBeGreaterThanOrEqual(10);
    expect(line.hasPenalty()).toBeTruthy();
    expect(line.getPenaltyAmount()).toBeGreaterThanOrEqual(10);
    expect(repoBorrow.stored).not.toBeNull();
    expect(repoBorrowLine.stored).not.toBeNull();
    expect(logger.error).not.toHaveBeenCalled();
  });
});
