import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidFilterError extends BadRequestError {
  constructor(name: string) {
    super(`Invalid filter: ${name}`);
  }
}
