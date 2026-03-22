import { BookSale } from '@/Domain/Book/book-sale';

describe('BookSale', () => {
  it('should create', () => {
    const sale = BookSale.create(true, 20.0, 5.0);

    expect(sale.isSaleable()).toBe(true);
    expect(sale.getPrice()).toBe(20.0);
    expect(sale.getDiscount()).toBe(5.0);
  });
});
