import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { BorrowCreateInput } from '@/Application/Borrow/Creator/borrow-create.payload';
import { BorrowRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { BorrowCreate } from '@/Application/Borrow/Creator/borrow-create';
import { SequenceNumberRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { BorrowCreateController } from '@/Infrastructure/Controller/V1/Borrow/borrow-create.controller';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { BorrowListViewData } from '@/Presentation/V1/Borrow/borrow-list.view';

describe('BorrowCreateController', () => {
  let loader: FixturePayload<BorrowCreateInput>;
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let repoCustomer: CustomerRepositoryStub;
  let repoBook: BookRepositoryStub;
  let controller: BorrowCreateController;

  beforeEach(() => {
    loader = new FixturePayload<BorrowCreateInput>();
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub();
    repoCustomer = new CustomerRepositoryStub();
    repoBook = new BookRepositoryStub();
    const repoSequence = new SequenceNumberRepositoryStub();
    const repoUser = new UserRepositoryStub();

    const creator = new BorrowCreate(
      repoBorrow,
      repoBorrowLine,
      repoCustomer,
      repoBook,
      repoSequence,
      repoUser,
    );
    controller = new BorrowCreateController(creator);
  });

  it('should fail when bad request', async () => {
    const data = loader.override({ lines: [] }).load('borrow-create');

    const promise = controller.create(data);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when not found', async () => {
    const data = loader.load('borrow-create');

    const promise = controller.create(data);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server', async () => {
    repoBook.error('any error');

    const data = loader.load('borrow-create');

    const promise = controller.create(data);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoCustomer.put(Ref.CustomerJohnDoe);

    const data = loader.load('borrow-create');

    const view = await controller.create(data);

    expect((view.data as BorrowListViewData).number).toBe('P-00002');
    expect(repoBorrow.stored).not.toBeNull();
    expect(repoBorrowLine.stored).not.toBeNull();
  });
});
