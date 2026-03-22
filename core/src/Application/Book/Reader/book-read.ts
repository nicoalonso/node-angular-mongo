import { Inject } from '@nestjs/common';
import { BookRepository } from '@/Domain/Book/book.repository';
import { Book } from '@/Domain/Book/book';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';

export class BookRead {
  constructor(@Inject(BookRepository) private repoBook: BookRepository) {}

  async dispatch(bookId: string): Promise<Book> {
    const book = await this.repoBook.obtainById(bookId);
    if (null === book) {
      throw new BookNotFoundError();
    }

    return book;
  }
}
