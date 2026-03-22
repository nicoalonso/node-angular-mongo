import { EntityRepositoryStub } from './entity.repository-stub';
import { BorrowLine, BorrowLineCollection } from '@/Domain/Borrow/borrow-line';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { BorrowRepositoryStub } from './borrow.repository-stub';
import { BookRepositoryStub } from './book.repository-stub';
import { Ref } from '../../../Fixtures/ref';
import { BorrowLineMother } from '../../../Fixtures/Mothers/borrow-line.mother';

export class BorrowLineRepositoryStub
  extends EntityRepositoryStub<BorrowLine>
  implements BorrowLineRepository
{
  constructor(
    private repoBorrow?: BorrowRepositoryStub,
    private repoBook?: BookRepositoryStub,
  ) {
    super();
  }

  obtainActiveByBook(bookId: string): Promise<BorrowLineCollection> {
    this.queryFilter = bookId;
    return Promise.resolve(this.list);
  }

  obtainByBook(bookId: string, limit?: number): Promise<BorrowLineCollection> {
    this.queryFilter = `${bookId}:${limit}`;
    return Promise.resolve(this.list);
  }

  obtainByBorrow(borrowId: string): Promise<BorrowLineCollection> {
    this.queryFilter = borrowId;
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const borrowJohnDoe = this.repoBorrow?.get(Ref.BorrowJohnDoe);
    const bookRomeoAndJuliet = this.repoBook?.get(Ref.BookRomeoAndJuliet);
    const bookDonQuijote = this.repoBook?.get(Ref.BookDonQuijote);

    const borrowJohnRomeoAndJuliet = BorrowLineMother.romeoAndJuliet({
      borrow: borrowJohnDoe,
      book: bookRomeoAndJuliet,
    });
    this.addFixture(Ref.BorrowLineJohnRomeoAndJuliet, borrowJohnRomeoAndJuliet);

    const borrowJohnDonQuijote = BorrowLineMother.donQuijote({
      borrow: borrowJohnDoe,
      book: bookDonQuijote,
    });
    this.addFixture(Ref.BorrowLineJohnQuijote, borrowJohnDonQuijote);
  }
}
