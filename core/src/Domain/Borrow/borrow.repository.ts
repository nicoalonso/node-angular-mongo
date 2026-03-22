import { ListRepository } from '@/Domain/Identity/list.repository';
import { Borrow, BorrowCollection } from '@/Domain/Borrow/borrow';

export interface BorrowRepository extends ListRepository<Borrow> {
  obtainByNumber(number: string): Promise<Borrow | null>;
  obtainByCustomer(
    customerId: string,
    limit?: number,
  ): Promise<BorrowCollection>;
  obtainByOverdue(): Promise<BorrowCollection>;
}

// istanbul ignore file
export const BorrowRepository = Symbol('BorrowRepository');
