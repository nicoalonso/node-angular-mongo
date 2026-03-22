import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';

export interface BookQueryPayload extends ListQueryPayload {
  title?: string;
  author?: string;
  editorial?: string;
  isbn?: string;
  language?: string;
  fromPublishedAt?: Date;
  toPublishedAt?: Date;
  fromPrice?: number;
  toPrice?: number;
  saleable?: boolean;
}
