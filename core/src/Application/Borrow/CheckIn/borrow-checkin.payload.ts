import { Payload, PayloadInput } from '@/Domain/Identity/payload';
import {
  BorrowLineInput,
  BorrowLinePayload,
} from '@/Application/Borrow/Creator/Payload/borrow-line.payload';
import { Collection } from '@/Domain/Identity/collection';

export interface BorrowCheckinInput {
  lines: BorrowLineInput[];
}

export class BorrowCheckinPayload extends Payload {
  protected lines: Collection<BorrowLinePayload>;

  constructor(payload: Partial<BorrowCheckinInput>) {
    super(payload as PayloadInput);

    this.lines = new Collection<BorrowLinePayload>(
      (payload.lines ?? []).map((line) => new BorrowLinePayload(line)),
    );
  }

  public getLines(): Collection<BorrowLinePayload> {
    return this.lines;
  }
}
