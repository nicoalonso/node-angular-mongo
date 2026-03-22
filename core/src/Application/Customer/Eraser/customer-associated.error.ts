import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class CustomerAssociatedError extends BadRequestError {
  constructor(message?: string) {
    super(
      message ??
        'The customer is associated with one or more sales or borrows.',
    );
  }
}
