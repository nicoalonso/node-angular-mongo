import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class BookAlreadyExistsError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Book already exists');
  }
}
