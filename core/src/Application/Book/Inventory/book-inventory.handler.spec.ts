import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { SaleLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { BookInventory } from '@/Application/Book/Inventory/book-inventory';
import { LoggerStub } from '../../../../test/Doubles/Infrastructure/Logger/logger-stub';
import { BookInventoryHandler } from '@/Application/Book/Inventory/book-inventory.handler';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { BookInventoryEvent } from '@/Application/Book/Inventory/book-inventory.event';
import { Ref } from '../../../../test/Fixtures/ref';

describe('BookInventoryHandler', () => {
  let repoBook: BookRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let handler: BookInventoryHandler;
  let logger: LoggerStub;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub();
    repoSaleLine = new SaleLineRepositoryStub();

    const inventory = new BookInventory(
      repoBook,
      repoPurchaseLine,
      repoSaleLine,
      new LoggerStub(),
    );
    logger = new LoggerStub();
    handler = new BookInventoryHandler(inventory, logger);
  });

  it('should fail when not found', async () => {
    const book = BookMother.romeoAndJuliet();
    const event = new BookInventoryEvent(book.getDescriptor());

    await handler.handleInventory(event);

    expect(logger.error).toHaveBeenCalledWith(
      `Error while dispatching book inventory event for book ${book.getDescriptor().getId()}: Book not found`,
    );
  });

  it('should run when calculate inventory', async () => {
    const book = repoBook.put(Ref.BookRomeoAndJuliet)!;
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);
    repoSaleLine.attach(Ref.SaleLineJohnDoe1Line2);

    const event = new BookInventoryEvent(book.getDescriptor());
    await handler.handleInventory(event);

    expect(repoBook.stored).not.toBeNull();
    expect(repoBook.stored?.getStock()).toBe(1);
    expect(logger.error).not.toHaveBeenCalled();
  });
});
