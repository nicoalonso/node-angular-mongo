import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class CustomerNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Customer not found');
  }
}
