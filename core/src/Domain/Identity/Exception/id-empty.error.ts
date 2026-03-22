import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class IdEmptyError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'ID cannot be empty');
  }
}
