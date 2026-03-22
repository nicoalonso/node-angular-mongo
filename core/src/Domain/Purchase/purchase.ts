import { Entity } from '@/Domain/Identity/entity';
import { ProviderDescriptor } from '@/Domain/Provider/provider-descriptor';
import { PurchaseInvoice } from '@/Domain/Purchase/purchase-invoice';
import { Provider } from '@/Domain/Provider/provider';
import { InvalidPurchaseDateError } from '@/Domain/Purchase/Exception/invalid-purchase-date.error';
import { Collection } from '@/Domain/Identity/collection';

export class Purchase extends Entity {
  private provider: ProviderDescriptor;
  private purchasedAt: Date;
  private invoice: PurchaseInvoice;

  constructor() {
    super();

    this.provider = new ProviderDescriptor();
    this.invoice = new PurchaseInvoice();
  }

  static create(
    provider: Provider,
    purchasedAt: Date,
    invoice: PurchaseInvoice,
    createdBy: string,
  ): Purchase {
    Purchase.check(purchasedAt);

    const purchase = new Purchase();
    purchase.provider = provider.getDescriptor();
    purchase.purchasedAt = purchasedAt;
    purchase.invoice = invoice;
    purchase.init(createdBy);

    return purchase;
  }

  modify(
    provider: Provider,
    purchasedAt: Date,
    invoice: PurchaseInvoice,
    updatedBy: string,
  ): void {
    Purchase.check(purchasedAt);

    this.provider = provider.getDescriptor();
    this.purchasedAt = purchasedAt;
    this.invoice = invoice;
    this.updated(updatedBy);
  }

  private static check(purchasedAt: Date): void {
    const limit = new Date();
    limit.setHours(0, 0, 0, 0);
    limit.setDate(limit.getDate() + 1);

    if (purchasedAt > limit) {
      throw new InvalidPurchaseDateError();
    }
  }

  getProvider(): ProviderDescriptor {
    return this.provider;
  }

  getPurchasedAt(): Date {
    return this.purchasedAt;
  }

  getInvoice(): PurchaseInvoice {
    return this.invoice;
  }
}

export type PurchaseCollection = Collection<Purchase>;
