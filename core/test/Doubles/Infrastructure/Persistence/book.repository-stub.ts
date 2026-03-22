import { Book, BookCollection } from '@/Domain/Book/book';
import { BookRepository } from '@/Domain/Book/book.repository';
import { Ref } from '../../../Fixtures/ref';
import { BookMother } from '../../../Fixtures/Mothers/book.mother';
import { EntityRepositoryStub } from './entity.repository-stub';
import { AuthorRepositoryStub } from './author.repository-stub';
import { EditorialRepositoryStub } from './editorial.repository-stub';

export class BookRepositoryStub
  extends EntityRepositoryStub<Book>
  implements BookRepository
{
  constructor(
    private repoAuthor?: AuthorRepositoryStub,
    private repoEditorial?: EditorialRepositoryStub,
  ) {
    super();
  }

  obtainByTitle(title: string): Promise<Book | null> {
    this.queryFilter = title;
    return Promise.resolve(this.read);
  }

  obtainByAuthor(authorId: string, limit?: number): Promise<BookCollection> {
    this.queryFilter = `${authorId}:${limit}`;
    return Promise.resolve(this.list);
  }

  obtainByEditorial(
    editorialId: string,
    limit?: number,
  ): Promise<BookCollection> {
    this.queryFilter = `${editorialId}:${limit}`;
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const shakespeare = this.repoAuthor?.get(Ref.AuthorShakespeare);
    const cervantes = this.repoAuthor?.get(Ref.AuthorCervantes);
    const anaya = this.repoEditorial?.get(Ref.EditorialAnaya);

    const romeoAndJuliet = BookMother.romeoAndJuliet({
      author: shakespeare,
      editorial: anaya,
    });
    this.addFixture(Ref.BookRomeoAndJuliet, romeoAndJuliet);

    const donQuijote = BookMother.donQuijote({
      author: cervantes,
      editorial: anaya,
    });
    this.addFixture(Ref.BookDonQuijote, donQuijote);
  }
}
