import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class EditorialBookAssociatedError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The editorial is associated with one or more books.');
  }
}
