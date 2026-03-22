import { Inject } from '@nestjs/common';
import { match } from 'ts-pattern';
import { BookInspector } from '@/Domain/Services/BookInspector/book-inspector';
import { BookBorrowInspect } from '@/Domain/Services/BookInspector/book-borrow-inspect';
import { BookSaleInspect } from '@/Domain/Services/BookInspector/book-sale-inspect';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';

export class BookInspectFactory {
  constructor(
    @Inject(BorrowLineRepository) private repoBorrowLine: BorrowLineRepository,
  ) {}

  create(isSale: boolean): BookInspector {
    return match(isSale)
      .with(true, () => new BookSaleInspect(this.repoBorrowLine))
      .otherwise(() => new BookBorrowInspect(this.repoBorrowLine));
  }
}
