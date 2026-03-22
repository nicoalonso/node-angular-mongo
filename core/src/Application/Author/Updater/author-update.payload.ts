import {
  AuthorCreateInput,
  AuthorCreatePayload,
} from '@/Application/Author/Creator/author-create.payload';

export type AuthorUpdateInput = AuthorCreateInput;

export class AuthorUpdatePayload extends AuthorCreatePayload {}
