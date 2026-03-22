import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class TitleEmptyError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Title cannot be empty');
  }
}
