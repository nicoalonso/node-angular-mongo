import { Payload, PayloadInput } from '@/Domain/Identity/payload';
import {
  BorrowLineInput,
  BorrowLinePayload,
} from '@/Application/Borrow/Creator/Payload/borrow-line.payload';
import { Collection } from '@/Domain/Identity/collection';

export interface BorrowCreateInput {
  customerId: string;
  lines: BorrowLineInput[];
}

export class BorrowCreatePayload extends Payload {
  protected customerId: string;
  protected lines: Collection<BorrowLinePayload>;

  constructor(payload: Partial<BorrowCreateInput>) {
    super(payload as PayloadInput);

    this.customerId = this.valet.toString(payload.customerId)!;
    this.lines = new Collection<BorrowLinePayload>(
      (payload.lines ?? []).map((line) => new BorrowLinePayload(line)),
    );
  }

  getCustomerId(): string {
    return this.customerId;
  }

  getLines(): Collection<BorrowLinePayload> {
    return this.lines;
  }
}
