import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { PurchaseUpdateInput } from '@/Application/Purchase/Updater/purchase-update.payload';
import { PurchaseRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/purchase-line.repository-stub';
import { ProviderRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';
import { BookRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';
import {
  assertDispatch,
  DomainBusStub,
} from '../../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseUpdate } from '@/Application/Purchase/Updater/purchase-update';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { PurchaseUpdateController } from '@/Infrastructure/Controller/V1/Purchase/purchase-update.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('PurchaseUpdateController', () => {
  let loader: FixturePayload<PurchaseUpdateInput>;
  let repoPurchase: PurchaseRepositoryStub;
  let repoPurchaseLine: PurchaseLineRepositoryStub;
  let repoProvider: ProviderRepositoryStub;
  let repoBook: BookRepositoryStub;
  let bus: DomainBusStub;
  let controller: PurchaseUpdateController;

  beforeEach(() => {
    bus = new DomainBusStub();
    repoBook = new BookRepositoryStub();
    repoProvider = new ProviderRepositoryStub();
    repoPurchase = new PurchaseRepositoryStub(repoProvider);
    repoPurchaseLine = new PurchaseLineRepositoryStub(repoPurchase, repoBook);
    const repoUser = new UserRepositoryStub();

    const updater = new PurchaseUpdate(
      repoPurchase,
      repoPurchaseLine,
      repoProvider,
      repoBook,
      repoUser,
      bus,
    );
    controller = new PurchaseUpdateController(updater);

    loader = new FixturePayload<PurchaseUpdateInput>();
  });

  it('should fail when not found', async () => {
    const payload = loader.load('purchase');

    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when provider not found', async () => {
    repoPurchase.put(Ref.PurchaseAmazonInv1);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);
    repoBook.put(Ref.BookRomeoAndJuliet);

    const payload = loader.load('purchase');

    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoPurchase.error('Error');
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);
    repoBook.put(Ref.BookRomeoAndJuliet);

    const payload = loader.load('purchase');

    const promise = controller.update('invalid-id', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when modify', async () => {
    repoPurchase.put(Ref.PurchaseAmazonInv1);
    repoPurchaseLine.attach(Ref.PurchaseLineAmazonLine1);
    repoBook.put(Ref.BookRomeoAndJuliet);
    repoProvider.put(Ref.ProviderAmazon);

    const payload = loader.load('purchase');

    await controller.update('invalid-id', payload);

    expect(repoPurchase.stored).not.toBeNull();
    expect(repoPurchaseLine.stored).not.toBeNull();
    expect(repoPurchaseLine.removed).not.toBeNull();
    assertDispatch(bus, 'purchase.updated');
  });
});
