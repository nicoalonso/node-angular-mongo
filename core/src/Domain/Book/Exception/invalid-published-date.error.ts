import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidPublishedDateError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Published date cannot be in the future.');
  }
}
