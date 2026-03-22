import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  BorrowCheckinInput,
  BorrowCheckinPayload,
} from '@/Application/Borrow/CheckIn/borrow-checkin.payload';

describe('BorrowCheckinPayload', () => {
  it('should run when create', () => {
    const loader = new FixturePayload<BorrowCheckinInput>();
    const data = loader.load('borrow-checkin');

    const payload = new BorrowCheckinPayload(data);

    expect(payload.getLines().count()).toBe(3);

    const line1 = payload.getLines().first()!;

    expect(line1.getLineId()).toBe('d6e20876-6f65-5181-a656-b34086d68b4f');
    expect(line1.getBookId()).toBe('d6e20876-6f65-5181-a656-b34086d68b4f');
    expect(line1.isReturned()).toBeTruthy();
  });
});
