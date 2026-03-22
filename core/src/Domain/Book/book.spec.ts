import { Author } from '@/Domain/Author/author';
import { Editorial } from '@/Domain/Editorial/editorial';
import { BookDetail } from '@/Domain/Book/book-detail';
import { BookSale } from '@/Domain/Book/book-sale';
import { AuthorMother } from '../../../test/Fixtures/Mothers/author.mother';
import { EditorialMother } from '../../../test/Fixtures/Mothers/editorial.mother';
import { BookDetailMother } from '../../../test/Fixtures/Mothers/book-detail.mother';
import { BookSaleMother } from '../../../test/Fixtures/Mothers/book-sale.mother';
import { Book } from '@/Domain/Book/book';
import { TitleEmptyError } from '@/Domain/Book/Exception/title-empty.error';

describe('Book', () => {
  let author: Author;
  let editorial: Editorial;
  let detail: BookDetail;
  let sale: BookSale;

  beforeEach(() => {
    author = AuthorMother.shakespeare();
    editorial = EditorialMother.anaya();
    detail = BookDetailMother.valid();
    sale = BookSaleMother.valid();
  });

  it('should fail when title empty', () => {
    expect(() => {
      Book.create(
        '',
        'description',
        author,
        editorial,
        detail,
        sale,
        'user-id-1',
      );
    }).toThrow(TitleEmptyError);
  });

  it('should create', () => {
    const book = Book.create(
      'Romeo and Juliet',
      'description',
      author,
      editorial,
      detail,
      sale,
      'test',
    );

    expect(book.getTitle()).toBe('Romeo and Juliet');
    expect(book.getDescription()).toBe('description');
    expect(book.getAuthor()).toEqual(author.getDescriptor());
    expect(book.getEditorial()).toEqual(editorial.getDescriptor());
    expect(book.getDetail()).toEqual(detail);
    expect(book.getSale()).toEqual(sale);
    expect(book.getStock()).toBe(0);
  });

  it('should run when modify', () => {
    const book = Book.create(
      'Romeo and Juliet',
      'description',
      author,
      editorial,
      detail,
      sale,
      'test',
    );

    book.modify(
      'Romeo and Juliet modified',
      'description modified',
      author,
      editorial,
      detail,
      sale,
      'test',
    );

    expect(book.getTitle()).toBe('Romeo and Juliet modified');
    expect(book.getDescription()).toBe('description modified');
  });

  it('should run when get descriptor', () => {
    const book = Book.create(
      'Romeo and Juliet',
      'description',
      author,
      editorial,
      detail,
      sale,
      'test',
    );

    const descriptor = book.getDescriptor();

    expect(descriptor.getId()).toBe(book.getId());
    expect(descriptor.getTitle()).toBe(book.getTitle());
    expect(descriptor.getIsbn()).toBe(book.getDetail().getIsbn());
  });

  it('should run when change stock', () => {
    const book = Book.create(
      'Romeo and Juliet',
      'description',
      author,
      editorial,
      detail,
      sale,
      'test',
    );

    book.changeStock(10);

    expect(book.getStock()).toBe(10);
  });
});
