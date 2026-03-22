import { Borrow } from '@/Domain/Borrow/borrow';
import { BorrowLineCollection } from '@/Domain/Borrow/borrow-line';

export interface BorrowDecorator extends Borrow {
  getLines(): BorrowLineCollection;
}

export class BorrowDecoratorBuilder {
  static make(borrow: Borrow, lines: BorrowLineCollection): BorrowDecorator {
    return new Proxy(borrow, {
      get(target, prop, receiver) {
        if (prop === 'getLines') {
          return () => lines;
        }

        return Reflect.get(target, prop, receiver);
      },
    }) as BorrowDecorator;
  }
}
