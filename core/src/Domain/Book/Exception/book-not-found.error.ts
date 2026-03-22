import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class BookNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Book not found');
  }
}
