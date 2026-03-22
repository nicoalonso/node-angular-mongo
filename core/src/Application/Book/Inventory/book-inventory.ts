import { Inject, Injectable, type LoggerService } from '@nestjs/common';
import { Book } from '@/Domain/Book/book';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { BookRepository } from '@/Domain/Book/book.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';

@Injectable()
export class BookInventory {
  constructor(
    @Inject(BookRepository) private readonly repoBook: BookRepository,
    @Inject(PurchaseLineRepository)
    private readonly repoPurchaseLine: PurchaseLineRepository,
    @Inject(SaleLineRepository) private repoSaleLine: SaleLineRepository,
    @Inject('LOGGER') private readonly logger: LoggerService,
  ) {}

  async dispatch(descriptor: BookDescriptor): Promise<void> {
    this.logger.log(
      `Dispatching inventory for book ${descriptor.getId()}: ${descriptor.getTitle()}`,
    );

    const book = await this.getBookOrFail(descriptor);
    let stock = 0;

    const purchasesLines = await this.repoPurchaseLine.obtainByBook(
      book.getId(),
    );
    this.logger.log(
      `Found ${purchasesLines.count()} purchase lines for book ${book.getId()}`,
    );

    for (const purchasesLine of purchasesLines) {
      stock += purchasesLine.getQuantity();
    }

    const saleLines = await this.repoSaleLine.obtainByBook(book.getId());
    this.logger.log(
      `Found ${saleLines.count()} sale lines for book ${book.getId()}`,
    );

    for (const saleLine of saleLines) {
      stock -= saleLine.getQuantity();
    }

    this.logger.log(`Calculated stock for book ${book.getId()}: ${stock}`);
    if (stock < 0) {
      this.logger.warn(
        `Stock for book ${book.getId()} is negative (${stock}). Setting it to 0.`,
      );
      stock = 0;
    }

    book.changeStock(stock);
    await this.repoBook.save(book);
  }

  private async getBookOrFail(descriptor: BookDescriptor): Promise<Book> {
    const book = await this.repoBook.obtainById(descriptor.getId());
    if (!book) {
      throw new BookNotFoundError();
    }

    return book;
  }
}
