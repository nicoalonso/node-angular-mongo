import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface BorrowQueryPayload extends ListQueryPayload {
  customerId?: string;
  customer?: string;
  customerNumber?: string;
  number?: string;
  fromBorrowDate?: string;
  toBorrowDate?: string;
  fromDueDate?: string;
  toDueDate?: string;
  totalBooks?: string;
  returned?: string;
  penalty?: string;
}
