import { BorrowPenaltyEvent } from '@/Application/Borrow/Sanctioner/borrow-penalty.event';
import { BorrowPenaltySerializer } from '@/Infrastructure/Serializer/Borrow/borrow-penalty.serializer';

describe('BorrowPenaltySerializer', () => {
  it('should encode', () => {
    const event = new BorrowPenaltyEvent();

    const message = BorrowPenaltySerializer.encode(event);

    expect(message).toEqual({
      action: event.action,
      type: event.type,
    });
  });

  it('should decode', () => {
    const event = BorrowPenaltySerializer.decode();

    expect(event).toBeInstanceOf(BorrowPenaltyEvent);
  });
});
