import { Author } from '@/Domain/Author/author';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { Editorial } from '@/Domain/Editorial/editorial';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { BookDetailPayload } from '@/Application/Book/Creator/Payload/book-detail.payload';
import { BookDetail } from '@/Domain/Book/book-detail';
import { InvalidPublishedDateError } from '@/Domain/Book/Exception/invalid-published-date.error';
import { BookSale } from '@/Domain/Book/book-sale';
import { BookSalePayload } from '@/Application/Book/Creator/Payload/book-sale.payload';

export abstract class BookMakeable {
  protected constructor(
    protected repoAuthor: AuthorRepository,
    protected repoEditorial: EditorialRepository,
  ) {}

  protected async findAuthor(authorId: string): Promise<Author> {
    const author = await this.repoAuthor.obtainById(authorId);
    if (null === author) {
      throw new AuthorNotFoundError();
    }

    return author;
  }

  protected async findEditorial(editorialId: string): Promise<Editorial> {
    const editorial = await this.repoEditorial.obtainById(editorialId);
    if (null === editorial) {
      throw new EditorialNotFoundError();
    }

    return editorial;
  }

  protected makeDetail(payload: BookDetailPayload): BookDetail {
    if (null === payload.getPublishedAt()) {
      throw new InvalidPublishedDateError('Published date is required');
    }

    return BookDetail.create(
      payload.getEdition(),
      payload.getIsbn(),
      payload.getLanguage(),
      payload.getPublishedAt()!,
      payload.getPages(),
    );
  }

  protected makeSale(payload: BookSalePayload): BookSale {
    return BookSale.create(
      payload.isSaleable(),
      payload.getPrice(),
      payload.getDiscount(),
    );
  }
}
