import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface PurchaseQueryPayload extends ListQueryPayload {
  provider?: string;
  fromPurchaseAt?: string;
  toPurchaseAt?: string;
  invoiceNumber?: string;
}
