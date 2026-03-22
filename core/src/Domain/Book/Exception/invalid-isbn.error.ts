import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidIsbnError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The ISBN is invalid');
  }
}
