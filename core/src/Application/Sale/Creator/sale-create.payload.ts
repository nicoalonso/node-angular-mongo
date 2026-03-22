import { Payload, PayloadInput } from '@/Domain/Identity/payload';
import { Collection } from '@/Domain/Identity/collection';
import {
  SaleInvoiceInput,
  SaleInvoicePayload,
} from '@/Application/Sale/Creator/Payload/sale-invoice.payload';
import {
  SaleLineInput,
  SaleLinePayload,
} from '@/Application/Sale/Creator/Payload/sale-line.payload';

export interface SaleCreateInput {
  customerId: string;
  invoice: SaleInvoiceInput;
  lines: SaleLineInput[];
}

export class SaleCreatePayload extends Payload {
  protected customerId: string;
  protected invoice: SaleInvoicePayload;
  protected lines: Collection<SaleLinePayload>;

  constructor(payload: Partial<SaleCreateInput>) {
    super(payload as PayloadInput);

    this.customerId = this.valet.toString(payload.customerId)!;
    this.invoice = new SaleInvoicePayload(payload.invoice ?? {});
    this.lines = new Collection<SaleLinePayload>(
      (payload.lines ?? []).map((line) => new SaleLinePayload(line)),
    );
  }

  getCustomerId(): string {
    return this.customerId;
  }

  getInvoice(): SaleInvoicePayload {
    return this.invoice;
  }

  getLines(): Collection<SaleLinePayload> {
    return this.lines;
  }
}
