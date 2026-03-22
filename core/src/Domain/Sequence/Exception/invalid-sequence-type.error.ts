import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidSequenceTypeError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'Invalid sequence type');
  }
}
