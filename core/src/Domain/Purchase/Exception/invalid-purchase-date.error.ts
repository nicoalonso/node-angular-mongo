import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidPurchaseDateError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Purchase date cannot be in the future.');
  }
}
