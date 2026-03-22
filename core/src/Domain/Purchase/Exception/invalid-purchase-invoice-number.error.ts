import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidPurchaseInvoiceNumberError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The purchase invoice number is required.');
  }
}
