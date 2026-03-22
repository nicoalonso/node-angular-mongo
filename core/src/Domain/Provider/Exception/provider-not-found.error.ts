import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class ProviderNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Provider not found');
  }
}
