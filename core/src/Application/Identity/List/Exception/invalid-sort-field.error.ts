import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidSortFieldError extends BadRequestError {
  constructor(field: string) {
    super(`Invalid sort field name: ${field}`);
  }
}
