import { Inject } from '@nestjs/common';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { BorrowNotFoundError } from '@/Domain/Borrow/Exception/borrow-not-found.error';
import {
  BorrowDecorator,
  BorrowDecoratorBuilder,
} from '@/Application/Borrow/Reader/borrow-decorator';

export class BorrowRead {
  constructor(
    @Inject(BorrowRepository) private repoBorrow: BorrowRepository,
    @Inject(BorrowLineRepository) private repoBorrowLine: BorrowLineRepository,
  ) {}

  async dispatch(borrowId: string): Promise<BorrowDecorator> {
    const borrow = await this.repoBorrow.obtainById(borrowId);
    if (null === borrow) {
      throw new BorrowNotFoundError();
    }

    const lines = await this.repoBorrowLine.obtainByBorrow(borrowId);

    return BorrowDecoratorBuilder.make(borrow, lines);
  }
}
