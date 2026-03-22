import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class ProviderAssociatedError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Provider has purchases and cannot be deleted');
  }
}
