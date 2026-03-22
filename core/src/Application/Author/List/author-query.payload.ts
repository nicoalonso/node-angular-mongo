import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface AuthorQueryPayload extends ListQueryPayload {
  name?: string;
  realName?: string;
  nationality?: string;
}
