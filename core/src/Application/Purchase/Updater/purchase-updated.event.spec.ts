import { PurchaseMother } from '../../../../test/Fixtures/Mothers/purchase.mother';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { PurchaseUpdatedEvent } from '@/Application/Purchase/Updater/purchase-updated.event';

describe('PurchaseUpdatedEvent', () => {
  it('should create', () => {
    const purchase = PurchaseMother.amazonInv1();
    const books = [BookMother.donQuijote().getDescriptor()];

    const event = new PurchaseUpdatedEvent(purchase, books);

    expect(event.getPurchase()).toBe(purchase);
    expect(event.getBooks()).toBe(books);
  });
});
