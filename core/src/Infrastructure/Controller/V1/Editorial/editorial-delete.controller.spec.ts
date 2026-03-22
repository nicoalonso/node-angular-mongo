import { EditorialRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { EditorialDelete } from '@/Application/Editorial/Eraser/editorial-delete';
import { EditorialDeleteController } from '@/Infrastructure/Controller/V1/Editorial/editorial-delete.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('EditorialDeleteController', () => {
  let repoEditorial: EditorialRepositoryStub;
  let repoBook: BookRepositoryStub;
  let controller: EditorialDeleteController;

  beforeEach(() => {
    repoEditorial = new EditorialRepositoryStub();
    repoBook = new BookRepositoryStub();
    const eraser = new EditorialDelete(repoEditorial, repoBook);
    controller = new EditorialDeleteController(eraser);
  });

  it('should fail when not found', async () => {
    const promise = controller.delete('invalid-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoEditorial.put(Ref.EditorialAnaya);
    repoBook.attach(Ref.BookRomeoAndJuliet);

    const promise = controller.delete('1235646');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoEditorial.error('error');

    const promise = controller.delete('1235646');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when removed', async () => {
    repoEditorial.put(Ref.EditorialAnaya);

    await controller.delete('1235646');

    expect(repoEditorial.removed).not.toBeNull();
  });
});
