import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class BorrowNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Borrow not found');
  }
}
