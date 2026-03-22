import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class EditorialAlreadyExistsError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Editorial already exists');
  }
}
