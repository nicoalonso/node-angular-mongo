import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

export class InvalidSaleInvoiceNumberError extends BadRequestError {
  constructor(message?: string) {
    super(message ?? 'The sale invoice number is required.');
  }
}
