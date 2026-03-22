import { Valet } from '@/Domain/Identity/valet';

export interface PayloadInput {
  name: string;
}

export class Payload {
  protected valet: Valet;
  protected name: string;

  constructor(payload: Partial<PayloadInput>) {
    this.valet = new Valet();
    this.name = this.valet.toString(payload.name)!;
  }

  getName(): string {
    return this.name;
  }
}
