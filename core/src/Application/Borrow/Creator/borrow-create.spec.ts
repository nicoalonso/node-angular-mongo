import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  BorrowCreateInput,
  BorrowCreatePayload,
} from '@/Application/Borrow/Creator/borrow-create.payload';
import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import { BorrowCreate } from '@/Application/Borrow/Creator/borrow-create';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { SequenceNumberRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { BorrowLinesEmptyError } from '@/Domain/Borrow/Exception/borrow-lines-empty.error';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';

describe('BorrowCreate', () => {
  let loader: FixturePayload<BorrowCreateInput>;
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let repoCustomer: CustomerRepositoryStub;
  let repoBook: BookRepositoryStub;
  let creator: BorrowCreate;

  beforeEach(() => {
    loader = new FixturePayload<BorrowCreateInput>();
    repoCustomer = new CustomerRepositoryStub();
    repoBorrow = new BorrowRepositoryStub(repoCustomer);
    repoBook = new BookRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow, repoBook);
    const repoSequence = new SequenceNumberRepositoryStub();
    const repoUser = new UserRepositoryStub();

    creator = new BorrowCreate(
      repoBorrow,
      repoBorrowLine,
      repoCustomer,
      repoBook,
      repoSequence,
      repoUser,
    );
  });

  it('should fail when has not lines', async () => {
    const data = loader.override({ lines: [] }).load('borrow-create');
    const payload = new BorrowCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(BorrowLinesEmptyError);
  });

  it('should fail when book not found', async () => {
    const data = loader.load('borrow-create');
    const payload = new BorrowCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should fail when customer not found', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);

    const data = loader.load('borrow-create');
    const payload = new BorrowCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(CustomerNotFoundError);
  });

  it('should run when create', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoCustomer.put(Ref.CustomerJohnDoe);

    const data = loader.load('borrow-create');
    const payload = new BorrowCreatePayload(data);

    const borrow = await creator.dispatch(payload);

    expect(borrow.getNumber()).toBe('P-00002');
    expect(repoBorrow.stored).not.toBeNull();
    expect(repoBorrowLine.stored).not.toBeNull();
  });
});
