import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class NameEmptyError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Name cannot be empty');
  }
}
