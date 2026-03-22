import { Inject } from '@nestjs/common';
import { Collection } from '@/Domain/Identity/collection';
import { Borrow } from '@/Domain/Borrow/borrow';
import { BorrowLineCollection } from '@/Domain/Borrow/borrow-line';
import { BorrowNotFoundError } from '@/Domain/Borrow/Exception/borrow-not-found.error';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { BorrowCheckinPayload } from '@/Application/Borrow/CheckIn/borrow-checkin.payload';
import { BorrowLinePayload } from '@/Application/Borrow/Creator/Payload/borrow-line.payload';

export class BorrowCheckin {
  constructor(
    @Inject(BorrowRepository) private repoBorrow: BorrowRepository,
    @Inject(BorrowLineRepository) private repoBorrowLine: BorrowLineRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(
    borrowId: string,
    payload: BorrowCheckinPayload,
  ): Promise<Borrow> {
    const borrow = await this.getBorrowOrFail(borrowId);
    const lines = await this.repoBorrowLine.obtainByBorrow(borrowId);

    await this.checkinLines(lines, payload.getLines());

    const countReturned = lines.filter((l) => l.isReturned()).count();

    const user = this.repoUser.obtainUser();
    borrow.modify(countReturned, user.name);
    await this.repoBorrow.save(borrow);

    return borrow;
  }

  private async getBorrowOrFail(borrowId: string): Promise<Borrow> {
    const borrow = await this.repoBorrow.obtainById(borrowId);
    if (!borrow) {
      throw new BorrowNotFoundError();
    }

    return borrow;
  }

  private async checkinLines(
    lines: BorrowLineCollection,
    payloadLines: Collection<BorrowLinePayload>,
  ): Promise<void> {
    for (const payloadLine of payloadLines) {
      if (!payloadLine.isReturned()) {
        continue;
      }

      const line = lines.findFirst(
        (l) => l.getId() === payloadLine.getLineId(),
      );
      if (!line) {
        continue;
      }

      line.checkIn();
      await this.repoBorrowLine.save(line);
    }
  }
}
