import {
  PurchaseCreateInput,
  PurchaseCreatePayload,
} from '@/Application/Purchase/Creator/purchase-create.payload';

export type PurchaseUpdateInput = PurchaseCreateInput;

export class PurchaseUpdatePayload extends PurchaseCreatePayload {}
