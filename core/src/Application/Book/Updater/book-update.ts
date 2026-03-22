import { Inject } from '@nestjs/common';
import { BookRepository } from '@/Domain/Book/book.repository';
import { Book } from '@/Domain/Book/book';
import { UserRepository } from '@/Domain/User/user-repository';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { BookUpdatePayload } from '@/Application/Book/Updater/book-update.payload';
import { BookMakeable } from '@/Application/Book/Creator/book-makeable';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';

export class BookUpdate extends BookMakeable {
  constructor(
    @Inject(BookRepository) private repoBook: BookRepository,
    @Inject(AuthorRepository) repoAuthor: AuthorRepository,
    @Inject(EditorialRepository) repoEditorial: EditorialRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {
    super(repoAuthor, repoEditorial);
  }

  async dispatch(bookId: string, payload: BookUpdatePayload): Promise<Book> {
    const book = await this.findBook(bookId);

    const author = await this.findAuthor(payload.getAuthorId());
    const editorial = await this.findEditorial(payload.getEditorialId());
    const detail = this.makeDetail(payload.getDetail());
    const sale = this.makeSale(payload.getSale());

    const user = this.repoUser.obtainUser();
    book.modify(
      payload.getTitle(),
      payload.getDescription(),
      author,
      editorial,
      detail,
      sale,
      user.name,
    );

    await this.repoBook.save(book);
    return book;
  }

  private async findBook(bookId: string) {
    const book = await this.repoBook.obtainById(bookId);
    if (null === book) {
      throw new BookNotFoundError();
    }

    return book;
  }
}
