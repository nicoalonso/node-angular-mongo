import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { PurchaseCreateInput } from '@/Application/Purchase/Creator/purchase-create.payload';
import { PurchaseRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseCreate } from '@/Application/Purchase/Creator/purchase-create';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { PurchaseCreateController } from '@/Infrastructure/Controller/V1/Purchase/purchase-create.controller';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { PurchaseListViewData } from '@/Presentation/V1/Purchase/purchase-list.view';

describe('PurchaseCreateController', () => {
  let loader: FixturePayload<PurchaseCreateInput>;
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoProvider: ProviderRepositoryStub;
  let repoBook: BookRepositoryStub;
  let bus: DomainBusStub;
  let controller: PurchaseCreateController;

  beforeEach(() => {
    loader = new FixturePayload<PurchaseCreateInput>();

    repoBook = new BookRepositoryStub();
    repoProvider = new ProviderRepositoryStub();
    repoPurchase = new PurchaseRepositoryStub(repoProvider);
    repoPurchaseLine = new PurchaseLineRepositoryStub(repoPurchase, repoBook);
    const repoUser = new UserRepositoryStub();
    bus = new DomainBusStub();

    const creator = new PurchaseCreate(
      repoPurchase,
      repoPurchaseLine,
      repoProvider,
      repoBook,
      repoUser,
      bus,
    );
    controller = new PurchaseCreateController(creator);
  });

  it('should fail when bad request', async () => {
    const payload = loader
      .override({
        purchasedAt: '',
      })
      .load('purchase');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when book not found', async () => {
    const payload = loader.load('purchase');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoBook.error('Error');

    const payload = loader.load('purchase');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoProvider.put(Ref.ProviderBestBuy);

    const payload = loader.load('purchase');

    const view = await controller.create(payload);

    expect((view.data as PurchaseListViewData).provider.name).toEqual(
      'Best Buy',
    );
    expect(repoPurchase.stored).not.toBeNull();
    expect(repoPurchaseLine.stored).not.toBeNull();
    assertDispatch(bus, 'purchase.created');
  });
});
