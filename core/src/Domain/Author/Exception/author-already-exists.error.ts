import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class AuthorAlreadyExistsError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Author already exists');
  }
}
