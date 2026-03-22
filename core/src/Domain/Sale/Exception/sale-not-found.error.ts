import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class SaleNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Sale not found');
  }
}
