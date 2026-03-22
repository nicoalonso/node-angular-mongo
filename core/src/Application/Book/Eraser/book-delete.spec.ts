import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { SaleLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookDelete } from '@/Application/Book/Eraser/book-delete';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';
import { BookAssociatedError } from '@/Application/Book/Eraser/book-associated.error';

describe('BookDelete', () => {
  let repoBook: BookRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let eraser: BookDelete;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub(undefined, repoBook);
    repoSaleLine = new SaleLineRepositoryStub(undefined, repoBook);
    repoBorrowLine = new BorrowLineRepositoryStub(undefined, repoBook);

    eraser = new BookDelete(
      repoBook,
      repoPurchaseLine,
      repoSaleLine,
      repoBorrowLine,
    );
  });

  it('should fail whe not found', async () => {
    const promise = eraser.dispatch('invalid-id');

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should fail when purchase associated', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);

    const promise = eraser.dispatch('book-romeo-and-juliet');

    await expect(promise).rejects.toThrow(BookAssociatedError);
  });

  it('should fail when sale associated', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoSaleLine.attach(Ref.SaleLineJohnDoe1Line1);

    const promise = eraser.dispatch('book-romeo-and-juliet');

    await expect(promise).rejects.toThrow(BookAssociatedError);
  });

  it('should fail when borrow associated', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);

    const promise = eraser.dispatch('book-romeo-and-juliet');

    await expect(promise).rejects.toThrow(BookAssociatedError);
  });

  it('should run when remove', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);

    await eraser.dispatch('book-romeo-and-juliet');

    expect(repoBook.removed).not.toBeNull();
  });
});
