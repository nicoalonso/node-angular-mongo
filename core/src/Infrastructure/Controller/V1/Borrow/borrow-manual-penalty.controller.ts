import { Controller, HttpCode, Inject, Post } from '@nestjs/common';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { BorrowPenaltyEvent } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';

@Controller('borrows/manual-penalty')
export class BorrowManualPenaltyController {
  constructor(@Inject(DomainBus) private bus: DomainBus) {}

  @Post()
  @HttpCode(202)
  manualPenalty(): void {
    const event = new BorrowPenaltyEvent();
    this.bus.dispatch(event);
  }
}
