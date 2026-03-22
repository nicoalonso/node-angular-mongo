import { PurchaseMother } from '../../../../test/Fixtures/Mothers/purchase.mother';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { PurchaseDeletedEvent } from '@/Application/Purchase/Eraser/purchase-deleted.event';

describe('PurchaseDeletedEvent', () => {
  it('should create', () => {
    const purchase = PurchaseMother.amazonInv1();
    const books = [BookMother.romeoAndJuliet().getDescriptor()];

    const event = new PurchaseDeletedEvent(purchase, books);

    expect(event.action).toEqual('purchase.deleted');
    expect(event.type).toEqual('purchase');
    expect(event.getPurchase()).toBe(purchase);
    expect(event.getBooks()).toBe(books);
  });
});
