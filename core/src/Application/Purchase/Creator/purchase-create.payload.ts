import { Payload, PayloadInput } from '@/Domain/Identity/payload';
import { Collection } from '@/Domain/Identity/collection';
import {
  PurchaseInvoiceInput,
  PurchaseInvoicePayload,
} from '@/Application/Purchase/Creator/Payload/purchase-invoice.payload';
import {
  PurchaseLineInput,
  PurchaseLinePayload,
} from '@/Application/Purchase/Creator/Payload/purchase-line.payload';

export interface PurchaseCreateInput {
  providerId: string;
  purchasedAt: string;
  invoice: PurchaseInvoiceInput;
  lines: PurchaseLineInput[];
}

export class PurchaseCreatePayload extends Payload {
  protected providerId: string;
  protected purchasedAt: Date | null;
  protected invoice: PurchaseInvoicePayload;
  protected lines: Collection<PurchaseLinePayload>;

  constructor(payload: Partial<PurchaseCreateInput>) {
    super(payload as PayloadInput);

    this.providerId = this.valet.toString(payload.providerId)!;
    this.purchasedAt = this.valet.toDate(payload.purchasedAt);
    this.invoice = new PurchaseInvoicePayload(payload.invoice ?? {});
    this.lines = new Collection<PurchaseLinePayload>(
      (payload.lines ?? []).map((line) => new PurchaseLinePayload(line)),
    );
  }

  getProviderId(): string {
    return this.providerId;
  }

  getPurchasedAt(): Date | null {
    return this.purchasedAt;
  }

  getInvoice(): PurchaseInvoicePayload {
    return this.invoice;
  }

  getLines(): Collection<PurchaseLinePayload> {
    return this.lines;
  }
}
