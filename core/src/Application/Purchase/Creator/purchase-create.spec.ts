import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  PurchaseCreateInput,
  PurchaseCreatePayload,
} from '@/Application/Purchase/Creator/purchase-create.payload';
import { PurchaseRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseCreate } from '@/Application/Purchase/Creator/purchase-create';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { InvalidPurchaseDateError } from '@/Domain/Purchase/Exception/invalid-purchase-date.error';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';
import { PurchaseAlreadyExistsError } from '@/Domain/Purchase/Exception/purchase-already-exists.error';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';

describe('PurchaseCreate', () => {
  let loader: FixturePayload<PurchaseCreateInput>;
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoProvider: ProviderRepositoryStub;
  let repoBook: BookRepositoryStub;
  let bus: DomainBusStub;
  let creator: PurchaseCreate;

  beforeEach(() => {
    loader = new FixturePayload<PurchaseCreateInput>();

    repoBook = new BookRepositoryStub();
    repoProvider = new ProviderRepositoryStub();
    repoPurchase = new PurchaseRepositoryStub(repoProvider);
    repoPurchaseLine = new PurchaseLineRepositoryStub(repoPurchase, repoBook);
    bus = new DomainBusStub();
    const repoUser = new UserRepositoryStub();

    creator = new PurchaseCreate(
      repoPurchase,
      repoPurchaseLine,
      repoProvider,
      repoBook,
      repoUser,
      bus,
    );
  });

  it('should fail when invalid purchase date', async () => {
    const data = loader
      .override({
        purchasedAt: '',
      })
      .load('purchase');
    const payload = new PurchaseCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(InvalidPurchaseDateError);
  });

  it('should fail when book not found', async () => {
    const data = loader.load('purchase');
    const payload = new PurchaseCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(BookNotFoundError);
  });

  it('should fail when already exists', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoPurchase.put(Ref.PurchaseBestBuyInv2);

    const data = loader.load('purchase');
    const payload = new PurchaseCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(PurchaseAlreadyExistsError);
  });

  it('should fail when provider not found', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);

    const data = loader.load('purchase');
    const payload = new PurchaseCreatePayload(data);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(ProviderNotFoundError);
  });

  it('should run when create', async () => {
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoProvider.put(Ref.ProviderBestBuy);

    const data = loader.load('purchase');
    const payload = new PurchaseCreatePayload(data);

    const purchase = await creator.dispatch(payload);

    expect(purchase.getProvider().getName()).toEqual('Best Buy');
    expect(repoPurchase.stored).not.toBeNull();
    expect(repoPurchaseLine.stored).not.toBeNull();
    assertDispatch(bus, 'purchase.created');
  });
});
