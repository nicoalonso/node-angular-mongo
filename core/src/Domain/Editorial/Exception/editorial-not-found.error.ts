import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

export class EditorialNotFoundError extends NotFoundError {
  constructor(message?: string) {
    super(message ?? 'Editorial not found');
  }
}
