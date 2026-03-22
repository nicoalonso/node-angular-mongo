import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class PurchaseNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Purchase not found');
  }
}
