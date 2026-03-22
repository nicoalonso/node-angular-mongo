import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface CustomerQueryPayload extends ListQueryPayload {
  name?: string;
  surname?: string;
  number?: string;
  active?: boolean;
  city?: string;
  vatNumber?: string;
}
