import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class BookAssociatedError extends BadRequestError {
  constructor(message?: string) {
    super(
      message ?? 'The book is associated with one or more purchases or sales.',
    );
  }
}
