import { BorrowPenaltyEvent } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';
import { Message } from '@/Infrastructure/Serializer/message';

export class BorrowPenaltySerializer {
  static encode(message: BorrowPenaltyEvent): Message {
    return {
      action: message.action,
      type: message.type,
    };
  }

  static decode(): BorrowPenaltyEvent {
    return new BorrowPenaltyEvent();
  }
}
