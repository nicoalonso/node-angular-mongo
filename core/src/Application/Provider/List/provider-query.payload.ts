import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface ProviderQueryPayload extends ListQueryPayload {
  name?: string;
  comercialName?: string;
  vatNumber?: string;
  website?: string;
}
