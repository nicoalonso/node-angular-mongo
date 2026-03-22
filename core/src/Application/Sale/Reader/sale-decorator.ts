import { Sale } from '@/Domain/Sale/sale';
import { SaleLineCollection } from '@/Domain/Sale/sale-line';

export interface SaleDecorator extends Sale {
  getLines(): SaleLineCollection;
}

export class SaleDecoratorBuilder {
  static make(sale: Sale, lines: SaleLineCollection): SaleDecorator {
    return new Proxy(sale, {
      get(target, prop, receiver) {
        if (prop === 'getLines') {
          return () => lines;
        }

        return Reflect.get(target, prop, receiver);
      },
    }) as SaleDecorator;
  }
}
