import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  BorrowCreateInput,
  BorrowCreatePayload,
} from '@/Application/Borrow/Creator/borrow-create.payload';

describe('BorrowCreateInput', () => {
  it('should run when create', () => {
    const loader = new FixturePayload<BorrowCreateInput>();
    const data = loader.load('borrow-create');

    const payload = new BorrowCreatePayload(data);

    expect(payload.getCustomerId()).toBe(
      'd6e20876-6f65-5181-a656-b34086d68b4f',
    );
    expect(payload.getLines().count()).toBe(1);

    const line = payload.getLines().first();
    expect(line!.getBookId()).toBe('d6e20876-6f65-5181-a656-b34086d68b4f');
  });
});
