import { Inject, type LoggerService } from '@nestjs/common';
import { Borrow } from '@/Domain/Borrow/borrow';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';

export class BorrowPenalty {
  // This value should be retrieved from admin config
  private readonly PENALTY_VALUE: number = 5;
  private readonly DAYS_RANGE: number = 7;

  constructor(
    @Inject(BorrowRepository) private repoBorrow: BorrowRepository,
    @Inject(BorrowLineRepository) private repoBorrowLine: BorrowLineRepository,
    @Inject('LOGGER') private readonly logger: LoggerService,
  ) {}

  async dispatch(): Promise<number> {
    this.logger.log('Start borrow penalty process');
    let penaltyBorrowCount = 0;

    const borrows = await this.repoBorrow.obtainByOverdue();
    this.logger.log(`Found ${borrows.count()} overdue borrows`);

    for (const borrow of borrows) {
      if (await this.manageBorrow(borrow)) {
        penaltyBorrowCount++;
      }
    }

    this.logger.log(
      `Finished borrow penalty process. Total penalized borrows: ${penaltyBorrowCount}`,
    );
    return penaltyBorrowCount;
  }

  private async manageBorrow(borrow: Borrow): Promise<boolean> {
    const books = await this.repoBorrowLine.obtainByBorrow(borrow.getId());
    const pendingBooks = books.filter((book) => !book.isReturned());
    this.logger.log(
      `For borrow ${borrow.getId()} found ${pendingBooks.count()} pending books`,
    );

    if (pendingBooks.isEmpty()) {
      this.logger.error(
        `The Borrow ${borrow.getId()} has no pending books. Skipping.`,
      );
      return false;
    }

    const dueDate = new Date();
    dueDate.setHours(0, 0, 0, 0);
    const amount = this.calculatePenalty(borrow, dueDate);
    borrow.penalize(amount);
    this.logger.log(`For borrow ${borrow.getId()} penalty amount: ${amount}`);

    for (const line of pendingBooks) {
      line.penalize(amount);
      await this.repoBorrowLine.save(line);
    }
    await this.repoBorrow.save(borrow);

    return true;
  }

  private calculatePenalty(borrow: Borrow, dueDate: Date): number {
    const diff = dueDate.getTime() - borrow.getDueDate().getTime();
    const weeks = Math.floor(diff / (this.DAYS_RANGE * 24 * 60 * 60 * 1000));
    this.logger.log(
      `Calculating penalty for borrow ${borrow.getId()}: overdue by ${weeks} week(s)`,
    );

    return this.PENALTY_VALUE * weeks;
  }
}
