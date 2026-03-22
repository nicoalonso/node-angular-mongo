import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidSaleDateError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Sale date cannot be in the future.');
  }
}
