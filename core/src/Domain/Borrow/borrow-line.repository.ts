import { BorrowLine, BorrowLineCollection } from '@/Domain/Borrow/borrow-line';
import { ListRepository } from '@/Domain/Identity/list.repository';

export interface BorrowLineRepository extends ListRepository<BorrowLine> {
  obtainByBorrow(borrowId: string): Promise<BorrowLineCollection>;
  obtainByBook(bookId: string, limit?: number): Promise<BorrowLineCollection>;
  obtainActiveByBook(bookId: string): Promise<BorrowLineCollection>;
}

// istanbul ignore file
export const BorrowLineRepository = Symbol('BorrowLineRepository');
