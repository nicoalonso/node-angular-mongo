import { ListRepository } from '@/Domain/Identity/list.repository';
import { SaleLine, SaleLineCollection } from '@/Domain/Sale/sale-line';

export interface SaleLineRepository extends ListRepository<SaleLine> {
  obtainBySale(saleId: string): Promise<SaleLineCollection>;
  obtainByBook(bookId: string, limit?: number): Promise<SaleLineCollection>;
}

// istanbul ignore file
export const SaleLineRepository = Symbol('SaleLineRepository');
