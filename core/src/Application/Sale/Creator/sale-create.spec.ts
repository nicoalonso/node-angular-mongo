import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  SaleCreateInput,
  SaleCreatePayload,
} from '@/Application/Sale/Creator/sale-create.payload';
import { SaleRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { SaleLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { SaleCreate } from '@/Application/Sale/Creator/sale-create';
import { SequenceNumberRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { InvalidSaleDateError } from '@/Domain/Sale/Exception/invalid-sale-date.error';
import { SaleLinesEmptyError } from '@/Domain/Sale/Exception/sale-lines-empty.error';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('SaleCreate', () => {
  let loader: FixturePayload<SaleCreateInput>;
  let repoSale: SaleRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let repoCustomer: CustomerRepositoryStub;
  let repoBook: BookRepositoryStub;
  let bus: DomainBusStub;
  let creator: SaleCreate;

  beforeEach(() => {
    loader = new FixturePayload<SaleCreateInput>();

    repoBook = new BookRepositoryStub();
    repoCustomer = new CustomerRepositoryStub();
    repoSale = new SaleRepositoryStub(repoCustomer);
    repoSaleLine = new SaleLineRepositoryStub(repoSale, repoBook);
    bus = new DomainBusStub();
    const repoSequenceNumber = new SequenceNumberRepositoryStub();
    const repoUser = new UserRepositoryStub();

    creator = new SaleCreate(
      repoSale,
      repoSaleLine,
      repoCustomer,
      repoBook,
      repoSequenceNumber,
      repoUser,
      bus,
    );
  });

  it('should fail when invalid date', async () => {
    const data = loader.load('sale');
    data.invoice.date = 'invalid-date';
    const payload = new SaleCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(InvalidSaleDateError);
  });

  it('should fail when empty lines', async () => {
    const data = loader.override({ lines: [] }).load('sale');
    const payload = new SaleCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(SaleLinesEmptyError);
  });

  it('should fail when book not found', async () => {
    const data = loader.load('sale');
    const payload = new SaleCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should fail when customer not found', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);

    const data = loader.load('sale');
    const payload = new SaleCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(CustomerNotFoundError);
  });

  it('should run when create', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoCustomer.put(Ref.CustomerJohnDoe);

    const data = loader.load('sale');
    const payload = new SaleCreatePayload(data);

    const sale = await creator.dispatch(payload);

    expect(sale.getInvoice().getTotal()).toBe(121);
    expect(repoSale.stored).not.toBeNull();
    expect(repoSaleLine.stored).not.toBeNull();
    assertDispatch(bus, 'sale.created');
  });
});
