import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { BorrowRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BorrowRead } from '@/Application/Borrow/Reader/borrow-read';
import { BorrowReadController } from '@/Infrastructure/Controller/V1/Borrow/borrow-read.controller';
import { BorrowReadViewData } from '@/Presentation/V1/Borrow/borrow-read.view';

describe('BorrowReadController', () => {
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let controller: BorrowReadController;

  beforeEach(() => {
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow);
    const reader = new BorrowRead(repoBorrow, repoBorrowLine);
    controller = new BorrowReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.read('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoBorrow.error('Database error');

    const promise = controller.read('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const borrow = repoBorrow.put(Ref.BorrowJohnDoe);
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);

    const view = await controller.read('borrow-id-1');

    expect((view.data as BorrowReadViewData).number).toEqual(
      borrow?.getNumber(),
    );
  });
});
