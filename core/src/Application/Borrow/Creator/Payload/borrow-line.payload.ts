import { Payload, PayloadInput } from '@/Domain/Identity/payload';

export interface BorrowLineInput {
  lineId: string;
  bookId: string;
  returned: boolean;
}

export class BorrowLinePayload extends Payload {
  protected lineId: string;
  protected bookId: string;
  protected returned: boolean;

  constructor(payload: Partial<BorrowLineInput>) {
    super(payload as PayloadInput);

    this.lineId = this.valet.toString(payload.lineId)!;
    this.bookId = this.valet.toString(payload.bookId)!;
    this.returned = this.valet.toBool(payload.returned)!;
  }

  getLineId(): string {
    return this.lineId;
  }

  getBookId(): string {
    return this.bookId;
  }

  isReturned(): boolean {
    return this.returned;
  }
}
