import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface SaleQueryPayload extends ListQueryPayload {
  customer?: string;
  fromDate?: string;
  toDate?: string;
  number?: string;
}
