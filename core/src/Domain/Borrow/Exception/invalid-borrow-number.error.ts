import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidBorrowNumberError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The borrow number is required.');
  }
}
