import { Entity } from '@/Domain/Identity/entity';
import { AuthorDescriptor } from '@/Domain/Author/author-descriptor';
import { EditorialDescriptor } from '@/Domain/Editorial/editorial-descriptor';
import { BookDetail } from '@/Domain/Book/book-detail';
import { BookSale } from '@/Domain/Book/book-sale';
import { Author } from '@/Domain/Author/author';
import { Editorial } from '@/Domain/Editorial/editorial';
import { TitleEmptyError } from '@/Domain/Book/Exception/title-empty.error';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { Collection } from '@/Domain/Identity/collection';

export class Book extends Entity {
  private title: string;
  private description: string;
  private author: AuthorDescriptor;
  private editorial: EditorialDescriptor;
  private detail: BookDetail;
  private sale: BookSale;
  private stock: number;

  constructor() {
    super();

    this.author = new AuthorDescriptor();
    this.editorial = new EditorialDescriptor();
    this.detail = new BookDetail();
    this.sale = new BookSale();
  }

  static create(
    title: string,
    description: string,
    author: Author,
    editorial: Editorial,
    detail: BookDetail,
    sale: BookSale,
    createdBy: string,
  ): Book {
    Book.check(title);

    const book = new Book();
    book.title = title;
    book.description = description;
    book.author = author.getDescriptor();
    book.editorial = editorial.getDescriptor();
    book.detail = detail;
    book.sale = sale;
    book.stock = 0;
    book.init(createdBy);

    return book;
  }

  modify(
    title: string,
    description: string,
    author: Author,
    editorial: Editorial,
    detail: BookDetail,
    sale: BookSale,
    updatedBy: string,
  ): void {
    Book.check(title);

    this.title = title;
    this.description = description;
    this.author = author.getDescriptor();
    this.editorial = editorial.getDescriptor();
    this.detail = detail;
    this.sale = sale;
    this.updated(updatedBy);
  }

  private static check(title: string): void {
    if (!title || title.trim() === '') {
      throw new TitleEmptyError();
    }
  }

  changeStock(stock: number): void {
    this.stock = stock;
  }

  getDescriptor(): BookDescriptor {
    return BookDescriptor.create(this.id, this.title, this.detail.getIsbn());
  }

  getTitle(): string {
    return this.title;
  }

  getDescription(): string {
    return this.description;
  }

  getAuthor(): AuthorDescriptor {
    return this.author;
  }

  getEditorial(): EditorialDescriptor {
    return this.editorial;
  }

  getDetail(): BookDetail {
    return this.detail;
  }

  getSale(): BookSale {
    return this.sale;
  }

  getStock(): number {
    return this.stock;
  }
}

export type BookCollection = Collection<Book>;
