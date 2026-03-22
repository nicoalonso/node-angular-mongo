import { BookInspector } from '@/Domain/Services/BookInspector/book-inspector';
import { Book } from '@/Domain/Book/book';

export class BookBorrowInspect extends BookInspector {
  override async available(book: Book): Promise<boolean> {
    const activeBorrows = await this.obtainActiveBorrows(book);
    return book.getStock() > activeBorrows.count();
  }
}
