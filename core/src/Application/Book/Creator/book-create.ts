import { Inject } from '@nestjs/common';
import { Book } from '@/Domain/Book/book';
import { BookRepository } from '@/Domain/Book/book.repository';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { BookAlreadyExistsError } from '@/Domain/Book/Exception/book-already-exists.error';
import { BookCreatePayload } from '@/Application/Book/Creator/book-create.payload';
import { BookMakeable } from '@/Application/Book/Creator/book-makeable';
import { UserRepository } from '@/Domain/User/user-repository';

export class BookCreate extends BookMakeable {
  constructor(
    @Inject(BookRepository) private repoBook: BookRepository,
    @Inject(AuthorRepository) repoAuthor: AuthorRepository,
    @Inject(EditorialRepository) repoEditorial: EditorialRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {
    super(repoAuthor, repoEditorial);
  }

  async dispatch(payload: BookCreatePayload): Promise<Book> {
    await this.checkAlreadyExists(payload);

    const author = await this.findAuthor(payload.getAuthorId());
    const editorial = await this.findEditorial(payload.getEditorialId());
    const detail = this.makeDetail(payload.getDetail());
    const sale = this.makeSale(payload.getSale());

    const user = this.repoUser.obtainUser();
    const book = Book.create(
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

  private async checkAlreadyExists(payload: BookCreatePayload): Promise<void> {
    const book = await this.repoBook.obtainByTitle(payload.getTitle());
    if (null !== book) {
      throw new BookAlreadyExistsError();
    }
  }
}
