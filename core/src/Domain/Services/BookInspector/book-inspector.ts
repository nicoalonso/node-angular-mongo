import { Book } from '@/Domain/Book/book';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { BorrowLineCollection } from '@/Domain/Borrow/borrow-line';

export abstract class BookInspector {
  constructor(private repoBorrowLine: BorrowLineRepository) {}

  abstract available(book: Book): Promise<boolean>;

  protected obtainActiveBorrows(book: Book): Promise<BorrowLineCollection> {
    return this.repoBorrowLine.obtainActiveByBook(book.getId());
  }
}
