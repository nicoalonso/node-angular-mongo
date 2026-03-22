import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class SaleLinesEmptyError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The sale invoice must have at least one line.');
  }
}
