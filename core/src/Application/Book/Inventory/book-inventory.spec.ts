import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { SaleLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { BookInventory } from '@/Application/Book/Inventory/book-inventory';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { LoggerStub } from '../../../../test/Doubles/Infrastructure/Logger/logger-stub';
import { Ref } from '../../../../test/Fixtures/ref';
import { PurchaseLineMother } from '../../../../test/Fixtures/Mothers/purchase-line.mother';
import { SaleLineMother } from '../../../../test/Fixtures/Mothers/sale-line.mother';

describe('BookInventory', () => {
  let repoBook: BookRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let inventory: BookInventory;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub();
    repoSaleLine = new SaleLineRepositoryStub();
    const logger = new LoggerStub();

    inventory = new BookInventory(
      repoBook,
      repoPurchaseLine,
      repoSaleLine,
      logger,
    );
  });

  it('should fail when book not found', async () => {
    const book = BookMother.romeoAndJuliet();

    const promise = inventory.dispatch(book.getDescriptor());

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should zero stock when lines not found', async () => {
    const book = repoBook.put(Ref.BookRomeoAndJuliet)!;

    await inventory.dispatch(book.getDescriptor());

    expect(repoBook.stored).not.toBeNull();
    expect(repoBook.stored?.getStock()).toBe(0);
  });

  it('should stock positive when has purchase lines', async () => {
    const book = repoBook.put(Ref.BookRomeoAndJuliet)!;
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);

    await inventory.dispatch(book.getDescriptor());

    expect(repoBook.stored).not.toBeNull();
    expect(repoBook.stored?.getStock()).toBe(2);
  });

  it('should stock positive when has purchase and sale lines', async () => {
    const book = repoBook.put(Ref.BookRomeoAndJuliet)!;
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);
    repoSaleLine.attach(Ref.SaleLineJohnDoe1Line2);

    await inventory.dispatch(book.getDescriptor());

    expect(repoBook.stored).not.toBeNull();
    expect(repoBook.stored?.getStock()).toBe(1);
  });

  it('should stock zero when has purchase and sale lines', async () => {
    const book = repoBook.put(Ref.BookRomeoAndJuliet)!;

    const purchaseLine = PurchaseLineMother.amazonLine1({
      book: book,
      quantity: 2,
    });
    repoPurchaseLine.manualAttach(purchaseLine);

    const saleLine = SaleLineMother.johnSale1Line1({
      book: book,
      quantity: 2,
    });
    repoSaleLine.manualAttach(saleLine);

    await inventory.dispatch(book.getDescriptor());

    expect(repoBook.stored).not.toBeNull();
    expect(repoBook.stored?.getStock()).toBe(0);
  });

  it('should stock zero when has only sale lines', async () => {
    const book = repoBook.put(Ref.BookRomeoAndJuliet)!;
    repoSaleLine.attach(Ref.SaleLineJohnDoe1Line2);

    await inventory.dispatch(book.getDescriptor());

    expect(repoBook.stored).not.toBeNull();
    expect(repoBook.stored?.getStock()).toBe(0);
  });
});
