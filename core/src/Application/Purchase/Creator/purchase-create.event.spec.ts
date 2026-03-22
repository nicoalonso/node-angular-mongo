import { PurchaseMother } from '../../../../test/Fixtures/Mothers/purchase.mother';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { PurchaseCreatedEvent } from '@/Application/Purchase/Creator/purchase-create.event';

describe('PurchaseCreatedEvent', () => {
  it('should create', () => {
    const purchase = PurchaseMother.amazonInv1();
    const book = BookMother.romeoAndJuliet();
    const books = [book.getDescriptor()];

    const event = new PurchaseCreatedEvent(purchase, books);

    expect(event.getPurchase()).toBe(purchase);
    expect(event.getBooks().length).toBe(1);
    expect(event.getBooks()).toBe(books);
  });
});
