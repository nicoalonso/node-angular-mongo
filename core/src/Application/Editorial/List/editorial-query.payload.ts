import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface EditorialQueryPayload extends ListQueryPayload {
  name?: string;
  comercialName?: string;
  website?: string;
}
