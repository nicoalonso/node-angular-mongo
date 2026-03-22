import { Inject } from '@nestjs/common';
import { BookRepository } from '@/Domain/Book/book.repository';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { BookInspectFactory } from '@/Domain/Services/BookInspector/book-inspect-factory';

export class BookAvailable {
  constructor(
    @Inject(BookRepository) private repoBook: BookRepository,
    private factory: BookInspectFactory,
  ) {}

  async dispatch(bookId: string, isSale: boolean): Promise<boolean> {
    const book = await this.repoBook.obtainById(bookId);
    if (null === book) {
      throw new BookNotFoundError();
    }

    const inspector = this.factory.create(isSale);

    return await inspector.available(book);
  }
}
