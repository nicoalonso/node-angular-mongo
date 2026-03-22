import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class CustomerAlreadyExistsError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Customer already exists');
  }
}
