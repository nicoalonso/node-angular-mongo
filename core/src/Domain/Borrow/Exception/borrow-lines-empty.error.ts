import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class BorrowLinesEmptyError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The borrow must have at least one line.');
  }
}
