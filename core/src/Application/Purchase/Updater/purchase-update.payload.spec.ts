import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import { PurchaseRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { PurchaseUpdate } from '@/Application/Purchase/Updater/purchase-update';
import {
  PurchaseUpdateInput,
  PurchaseUpdatePayload,
} from '@/Application/Purchase/Updater/purchase-update.payload';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('PurchaseUpdate', () => {
  let loader: FixturePayload<PurchaseUpdateInput>;
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoProvider: ProviderRepositoryStub;
  let repoBook: BookRepositoryStub;
  let bus: DomainBusStub;
  let updater: PurchaseUpdate;

  beforeEach(() => {
    loader = new FixturePayload<PurchaseUpdateInput>();

    bus = new DomainBusStub();
    repoBook = new BookRepositoryStub();
    repoProvider = new ProviderRepositoryStub();
    repoPurchase = new PurchaseRepositoryStub(repoProvider);
    repoPurchaseLine = new PurchaseLineRepositoryStub(repoPurchase, repoBook);
    const repoUser = new UserRepositoryStub();

    updater = new PurchaseUpdate(
      repoPurchase,
      repoPurchaseLine,
      repoProvider,
      repoBook,
      repoUser,
      bus,
    );
  });

  it('should fail when not found', async () => {
    const data = loader.load('purchase');
    const payload = new PurchaseUpdatePayload(data);

    const promise = updater.dispatch('invalid-id', payload);

    await expect(promise).rejects.toThrow(PurchaseNotFoundError);
  });

  it('should run when modify', async () => {
    repoProvider.put(Ref.ProviderAmazon);
    repoBook.put(Ref.BookRomeoAndJuliet);

    repoPurchase.put(Ref.PurchaseAmazonInv1);
    const line1 = repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1)!;
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine2);

    const data = loader.load('purchase');
    data.lines[0].lineId = line1.getId();
    const payload = new PurchaseUpdatePayload(data);

    await updater.dispatch('4654656', payload);

    expect(repoPurchase.stored).not.toBeNull();
    expect(repoPurchaseLine.stored).not.toBeNull();
    expect(repoPurchaseLine.removed).not.toBeNull();
    assertDispatch(bus, 'purchase.updated');
  });
});
