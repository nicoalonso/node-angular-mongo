import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { SaleCreateInput } from '@/Application/Sale/Creator/sale-create.payload';
import { SaleRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { SaleLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { SaleCreate } from '@/Application/Sale/Creator/sale-create';
import { SequenceNumberRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { SaleCreateController } from '@/Infrastructure/Controller/V1/Sale/sale-create.controller';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { SaleListViewData } from '@/Presentation/V1/Sale/sale-list.view';

describe('SaleCreateController', () => {
  let loader: FixturePayload<SaleCreateInput>;
  let repoSale: SaleRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let repoCustomer: CustomerRepositoryStub;
  let repoBook: BookRepositoryStub;
  let bus: DomainBusStub;
  let controller: SaleCreateController;

  beforeEach(() => {
    loader = new FixturePayload<SaleCreateInput>();

    repoBook = new BookRepositoryStub();
    repoCustomer = new CustomerRepositoryStub();
    repoSale = new SaleRepositoryStub(repoCustomer);
    repoSaleLine = new SaleLineRepositoryStub(repoSale, repoBook);
    const repoSequenceNumber = new SequenceNumberRepositoryStub();
    const repoUser = new UserRepositoryStub();
    bus = new DomainBusStub();

    const creator = new SaleCreate(
      repoSale,
      repoSaleLine,
      repoCustomer,
      repoBook,
      repoSequenceNumber,
      repoUser,
      bus,
    );
    controller = new SaleCreateController(creator);
  });

  it('should fail when bad request', async () => {
    const payload = loader.load('sale');
    payload.invoice.date = 'invalid-date';

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when book not found', async () => {
    const payload = loader.load('sale');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoBook.error('server error');

    const payload = loader.load('sale');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoCustomer.put(Ref.CustomerJohnDoe);

    const payload = loader.load('sale');
    const view = await controller.create(payload);

    expect((view.data as SaleListViewData).invoice.total).toBe(121);
    expect(repoSale.stored).not.toBeNull();
    expect(repoSaleLine.stored).not.toBeNull();
    assertDispatch(bus, 'sale.created');
  });
});
