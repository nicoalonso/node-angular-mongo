import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { BorrowCheckinInput } from '@/Application/Borrow/CheckIn/borrow-checkin.payload';
import { BorrowRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BorrowCheckin } from '@/Application/Borrow/CheckIn/borrow-checkin';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { BorrowCheckinController } from '@/Infrastructure/Controller/V1/Borrow/borrow-checkin.controller';
import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('BorrowCheckinController', () => {
  let loader: FixturePayload<BorrowCheckinInput>;
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let controller: BorrowCheckinController;

  beforeEach(() => {
    loader = new FixturePayload<BorrowCheckinInput>();
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow);
    const repoUser = new UserRepositoryStub();
    const checker = new BorrowCheckin(repoBorrow, repoBorrowLine, repoUser);
    controller = new BorrowCheckinController(checker);
  });

  it('should fail when not found', async () => {
    const payload = loader.load('borrow-checkin');

    const promise = controller.checkin('invalid-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when server error', async () => {
    repoBorrow.error('error');

    const payload = loader.load('borrow-checkin');

    const promise = controller.checkin('invalid-id', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when checkin', async () => {
    repoBorrow.put(Ref.BorrowJohnDoe);
    const line1 = repoBorrowLine.attach(Ref.BorrowLineJohnRomeoAndJuliet)!;
    const line2 = repoBorrowLine.attach(Ref.BorrowLineJohnQuijote)!;

    const payload = loader.load('borrow-checkin');

    payload.lines[0].lineId = line1.getId();
    payload.lines[1].lineId = line2.getId();

    await controller.checkin('invalid-id', payload);

    expect(repoBorrow.stored).not.toBeNull();
    expect(repoBorrowLine.stored).not.toBeNull();
  });
});
