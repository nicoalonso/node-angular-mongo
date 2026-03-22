import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class AuthorBookAssociatedError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The author is associated with one or more books.');
  }
}
