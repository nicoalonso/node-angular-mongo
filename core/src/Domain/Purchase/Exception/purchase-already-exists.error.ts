import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class PurchaseAlreadyExistsError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Purchase already exists');
  }
}
