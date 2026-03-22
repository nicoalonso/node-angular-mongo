import { BookInspector } from '@/Domain/Services/BookInspector/book-inspector';
import { Book } from '@/Domain/Book/book';

export class BookSaleInspect extends BookInspector {
  private readonly MIN_STOCK_FOR_SALE: number = 3;

  override async available(book: Book): Promise<boolean> {
    const activeBorrows = await this.obtainActiveBorrows(book);
    const availableStock = book.getStock() - activeBorrows.count();
    return availableStock >= this.MIN_STOCK_FOR_SALE;
  }
}
