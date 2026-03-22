import { ListRepository } from '@/Domain/Identity/list.repository';
import { Sale, SaleCollection } from '@/Domain/Sale/sale';

export interface SaleRepository extends ListRepository<Sale> {
  obtainByNumber(number: string): Promise<Sale | null>;
  obtainByCustomer(customerId: string, limit?: number): Promise<SaleCollection>;
}

// istanbul ignore file
export const SaleRepository = Symbol('SaleRepository');
