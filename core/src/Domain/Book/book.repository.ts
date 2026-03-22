import { ListRepository } from '@/Domain/Identity/list.repository';
import { Book, BookCollection } from '@/Domain/Book/book';

export interface BookRepository extends ListRepository<Book> {
  obtainByTitle(title: string): Promise<Book | null>;
  obtainByAuthor(authorId: string, limit?: number): Promise<BookCollection>;
  obtainByEditorial(
    editorialId: string,
    limit?: number,
  ): Promise<BookCollection>;
}

// istanbul ignore next
export const BookRepository = Symbol('BookRepository');
