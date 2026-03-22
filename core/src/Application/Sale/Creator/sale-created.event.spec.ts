import { SaleMother } from '../../../../test/Fixtures/Mothers/sale.mother';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { SaleCreatedEvent } from '@/Application/Sale/Creator/sale-created.event';

describe('SaleCreatedEvent', () => {
  it('should create', () => {
    const sale = SaleMother.johnDoeSale1();
    const books = [BookMother.romeoAndJuliet().getDescriptor()];

    const event = new SaleCreatedEvent(sale, books);

    expect(event.getSale()).toBe(sale);
    expect(event.getBooks()).toBe(books);
  });
});
