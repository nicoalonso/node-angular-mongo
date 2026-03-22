import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { BookRead } from '@/Application/Book/Reader/book-read';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { BookReadController } from '@/Infrastructure/Controller/V1/Book/book-read.controller';
import { BookViewData } from '@/Presentation/V1/Book/book-read.view';

describe('BookReadController', () => {
  let repoBook: BookRepositoryStub;
  let controller: BookReadController;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    const reader = new BookRead(repoBook);
    controller = new BookReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.getBook('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoBook.error('Database error');

    const promise = controller.getBook('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const book = repoBook.put(Ref.BookDonQuijote);

    const view = await controller.getBook('book-id-1');

    expect((view.data as BookViewData).title).toEqual(book?.getTitle());
  });
});
