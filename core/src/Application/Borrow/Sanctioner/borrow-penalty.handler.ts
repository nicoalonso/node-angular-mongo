import { Inject, Injectable, type LoggerService } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { BorrowPenalty } from '@/Application/Borrow/Sanctioner/borrow-penalty';
import { BorrowPenaltyEvent } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';

@Injectable()
export class BorrowPenaltyHandler {
  constructor(
    private penalty: BorrowPenalty,
    @Inject('LOGGER') private readonly logger: LoggerService,
  ) {}

  @OnEvent('borrow.penalty')
  async handleBorrowPenalty(event: BorrowPenaltyEvent): Promise<void> {
    try {
      this.logger.log(`Received borrow penalty event: ${event.action}`);
      const penalizedCount = await this.penalty.dispatch();
      this.logger.log(
        `Borrow penalty process completed. Total penalized borrows: ${penalizedCount}`,
      );
    } catch (e) {
      // istanbul ignore next
      const error = e as Error;
      // istanbul ignore next
      this.logger.error(
        `Error while handling borrow penalty event: ${error.message}`,
      );
    }
  }
}
