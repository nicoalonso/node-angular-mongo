import { Inject } from '@nestjs/common';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { BookRepository } from '@/Domain/Book/book.repository';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { BookAssociatedError } from '@/Application/Book/Eraser/book-associated.error';

export class BookDelete {
  constructor(
    @Inject(BookRepository) private repoBook: BookRepository,
    @Inject(PurchaseLineRepository)
    private repoPurchaseLine: PurchaseLineRepository,
    @Inject(SaleLineRepository) private repoSaleLine: SaleLineRepository,
    @Inject(BorrowLineRepository) private repoBorrowLine: BorrowLineRepository,
  ) {}

  async dispatch(bookId: string): Promise<void> {
    const book = await this.repoBook.obtainById(bookId);
    if (null === book) {
      throw new BookNotFoundError();
    }

    await this.checkAssociated(bookId);

    await this.repoBook.remove(book.getId());
  }

  private async checkAssociated(bookId: string): Promise<void> {
    const purchaseLines = await this.repoPurchaseLine.obtainByBook(bookId, 1);
    if (!purchaseLines.isEmpty()) {
      throw new BookAssociatedError();
    }

    const borrowLines = await this.repoBorrowLine.obtainByBook(bookId, 1);
    if (!borrowLines.isEmpty()) {
      throw new BookAssociatedError(
        'The book is associated with one or more borrows.',
      );
    }

    const saleLines = await this.repoSaleLine.obtainByBook(bookId, 1);
    if (!saleLines.isEmpty()) {
      throw new BookAssociatedError(
        'The book is associated with one or more sales.',
      );
    }
  }
}
