import { Purchase } from '@/Domain/Purchase/purchase';
import { PurchaseLineCollection } from '@/Domain/Purchase/purchase-line';

export interface PurchaseDecorator extends Purchase {
  getLines(): PurchaseLineCollection;
}

export class PurchaseDecoratorBuilder {
  static make(
    purchase: Purchase,
    lines: PurchaseLineCollection,
  ): PurchaseDecorator {
    return new Proxy(purchase, {
      get(target, prop, receiver) {
        if (prop === 'getLines') {
          return () => lines;
        }

        return Reflect.get(target, prop, receiver);
      },
    }) as PurchaseDecorator;
  }
}
