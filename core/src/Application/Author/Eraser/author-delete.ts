import { Inject } from '@nestjs/common';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { Author } from '@/Domain/Author/author';
import { BookRepository } from '@/Domain/Book/book.repository';
import { AuthorBookAssociatedError } from '@/Application/Author/Eraser/author-book-associated.error';

export class AuthorDelete {
  constructor(
    @Inject(AuthorRepository) private repoAuthor: AuthorRepository,
    @Inject(BookRepository) private repoBook: BookRepository,
  ) {}

  async dispatch(authorId: string): Promise<void> {
    const author = await this.repoAuthor.obtainById(authorId);
    if (null === author) {
      throw new AuthorNotFoundError();
    }

    await this.searchBooksRelated(author);

    await this.repoAuthor.remove(author.getId());
  }

  private async searchBooksRelated(author: Author): Promise<void> {
    const books = await this.repoBook.obtainByAuthor(author.getId(), 1);
    if (!books.isEmpty()) {
      throw new AuthorBookAssociatedError();
    }
  }
}
