import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidDeathDateError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Death date cannot be in the future.');
  }
}
