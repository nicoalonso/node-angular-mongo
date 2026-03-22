import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  BorrowCheckinInput,
  BorrowCheckinPayload,
} from '@/Application/Borrow/CheckIn/borrow-checkin.payload';
import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BorrowCheckin } from '@/Application/Borrow/CheckIn/borrow-checkin';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { BorrowNotFoundError } from '@/Domain/Borrow/Exception/borrow-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BorrowCheckin', () => {
  let loader: FixturePayload<BorrowCheckinInput>;
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let checker: BorrowCheckin;

  beforeEach(() => {
    loader = new FixturePayload<BorrowCheckinInput>();
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow);
    const repoUser = new UserRepositoryStub();
    checker = new BorrowCheckin(repoBorrow, repoBorrowLine, repoUser);
  });

  it('should fail when not found', async () => {
    const data = loader.load('borrow-checkin');
    const payload = new BorrowCheckinPayload(data);

    const promise = checker.dispatch('invalid-id', payload);

    await expect(promise).rejects.toThrow(BorrowNotFoundError);
  });

  it('should run when checked', async () => {
    repoBorrow.put(Ref.BorrowJohnDoe);
    const line1 = repoBorrowLine.attach(Ref.BorrowLineJohnRomeoAndJuliet)!;
    const line2 = repoBorrowLine.attach(Ref.BorrowLineJohnQuijote)!;

    const data = loader.load('borrow-checkin');
    data.lines[0].lineId = line1.getId();
    data.lines[1].lineId = line2.getId();

    const payload = new BorrowCheckinPayload(data);

    const borrow = await checker.dispatch('123456', payload);

    expect(borrow.getTotalReturnedBooks()).toBe(1);
    expect(repoBorrow.stored).not.toBeNull();
    expect(repoBorrowLine.stored).not.toBeNull();
  });
});
