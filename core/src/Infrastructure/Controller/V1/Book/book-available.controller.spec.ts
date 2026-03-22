import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { BookAvailable } from '@/Application/Book/Available/book-available';
import { BorrowLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BookInspectFactory } from '@/Domain/Services/BookInspector/book-inspect-factory';
import { BookAvailableController } from '@/Infrastructure/Controller/V1/Book/book-available.controller';
import { NotFoundException } from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('BookAvailableController', () => {
  let repoBook: BookRepositoryStub;
  let controller: BookAvailableController;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    const repoBorrowLine = new BorrowLineRepositoryStub(undefined, repoBook);
    const factory = new BookInspectFactory(repoBorrowLine);
    const available = new BookAvailable(repoBook, factory);
    controller = new BookAvailableController(available);
  });

  it('should fail when not found', async () => {
    const promise = controller.invoke('invalid-id', { isSale: true });

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should run when available', async () => {
    const book = repoBook.put(Ref.BookDonQuijote);
    book?.changeStock(10);

    const result = await controller.invoke('invalid-id', { isSale: true });

    expect(result).toEqual({
      data: {
        available: true,
      },
    });
  });
});
