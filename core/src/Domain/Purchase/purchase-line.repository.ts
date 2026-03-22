import { ListRepository } from '@/Domain/Identity/list.repository';
import {
  PurchaseLine,
  PurchaseLineCollection,
} from '@/Domain/Purchase/purchase-line';

export interface PurchaseLineRepository extends ListRepository<PurchaseLine> {
  obtainByPurchase(purchaseId: string): Promise<PurchaseLineCollection>;
  obtainByBook(bookId: string, limit?: number): Promise<PurchaseLineCollection>;
}

// istanbul ignore file
export const PurchaseLineRepository = Symbol('PurchaseLineRepository');
