import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { SaleLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookDelete } from '@/Application/Book/Eraser/book-delete';
import { BookDeleteController } from '@/Infrastructure/Controller/V1/Book/book-delete.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('BookDeleteController', () => {
  let repoBook: BookRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let controller: BookDeleteController;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    repoPurchaseLine = new PurchaseLineRepositoryStub(undefined, repoBook);
    repoSaleLine = new SaleLineRepositoryStub(undefined, repoBook);
    repoBorrowLine = new BorrowLineRepositoryStub(undefined, repoBook);

    const eraser = new BookDelete(
      repoBook,
      repoPurchaseLine,
      repoSaleLine,
      repoBorrowLine,
    );
    controller = new BookDeleteController(eraser);
  });

  it('should fail when not found', async () => {
    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when purchase associated', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when sale associated', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when borrow associated', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoBook.error('server error');

    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when removed', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);

    await controller.delete('invalid-id');

    expect(repoBook.removed).not.toBeNull();
  });
});
