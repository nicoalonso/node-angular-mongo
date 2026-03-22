import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidBirthDateError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Birth date cannot be in the future.');
  }
}
