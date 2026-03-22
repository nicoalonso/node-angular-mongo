import {
  CustomerCreateInput,
  CustomerCreatePayload,
} from '@/Application/Customer/Creator/customer-create.payload';

export interface CustomerMembershipInput {
  active: boolean;
}

export interface CustomerUpdateInput extends CustomerCreateInput {
  membership: CustomerMembershipInput;
}

export class CustomerUpdatePayload extends CustomerCreatePayload {
  protected active: boolean;

  constructor(payload: Partial<CustomerUpdateInput>) {
    super(payload);

    const membership = this.valet.toObject<CustomerMembershipInput>(
      payload.membership,
    )!;
    this.active = this.valet.toBool(membership.active, true)!;
  }

  isActive(): boolean {
    return this.active;
  }
}
