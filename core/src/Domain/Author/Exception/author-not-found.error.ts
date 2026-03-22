import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class AuthorNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Author not found');
  }
}
