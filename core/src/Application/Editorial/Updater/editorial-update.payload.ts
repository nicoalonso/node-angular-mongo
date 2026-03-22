import {
  EditorialCreateInput,
  EditorialCreatePayload,
} from '@/Application/Editorial/Creator/editorial-create.payload';

export type EditorialUpdateInput = EditorialCreateInput;

export class EditorialUpdatePayload extends EditorialCreatePayload {}
