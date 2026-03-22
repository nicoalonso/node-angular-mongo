import { ListRepository } from '@/Domain/Identity/list.repository';
import { Purchase, PurchaseCollection } from '@/Domain/Purchase/purchase';

export interface PurchaseRepository extends ListRepository<Purchase> {
  obtainByProviderAndNumber(
    providerId: string,
    invoiceNumber: string,
  ): Promise<Purchase | null>;

  obtainByProvider(
    providerId: string,
    limit?: number,
  ): Promise<PurchaseCollection>;
}

// istanbul ignore file
export const PurchaseRepository = Symbol('PurchaseRepository');
