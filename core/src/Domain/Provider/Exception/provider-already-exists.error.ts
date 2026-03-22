import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class ProviderAlreadyExistsError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Provider already exists');
  }
}
