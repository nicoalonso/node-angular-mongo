import { EntityRepositoryStub } from './entity.repository-stub';
import {
  PurchaseLine,
  PurchaseLineCollection,
} from '@/Domain/Purchase/purchase-line';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { PurchaseRepositoryStub } from './purchase.repository-stub';
import { BookRepositoryStub } from './book.repository-stub';
import { Ref } from '../../../Fixtures/ref';
import { PurchaseLineMother } from '../../../Fixtures/Mothers/purchase-line.mother';

export class PurchaseLineRepositoryStub
  extends EntityRepositoryStub<PurchaseLine>
  implements PurchaseLineRepository
{
  constructor(
    private repoPurchase?: PurchaseRepositoryStub,
    private repoBook?: BookRepositoryStub,
  ) {
    super();
  }

  obtainByPurchase(purchaseId: string): Promise<PurchaseLineCollection> {
    this.queryFilter = purchaseId;
    return Promise.resolve(this.list);
  }

  obtainByBook(
    bookId: string,
    limit?: number,
  ): Promise<PurchaseLineCollection> {
    this.queryFilter = `${bookId}:${limit}`;
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const purchaseAmazonInv1 = this.repoPurchase?.get(Ref.PurchaseAmazonInv1);
    const purchaseBestBuyInv2 = this.repoPurchase?.get(Ref.PurchaseBestBuyInv2);

    const bookRomeoAndJuliet = this.repoBook?.get(Ref.BookRomeoAndJuliet);
    const bookDonQuijote = this.repoBook?.get(Ref.BookDonQuijote);

    const amazonLine1 = PurchaseLineMother.amazonLine1({
      purchase: purchaseAmazonInv1,
      book: bookRomeoAndJuliet,
    });
    this.addFixture(Ref.PurchaseLineAmazonLine1, amazonLine1);

    const amazonLine2 = PurchaseLineMother.amazonLine2({
      purchase: purchaseAmazonInv1,
      book: bookDonQuijote,
    });
    this.addFixture(Ref.PurchaseLineAmazonLine2, amazonLine2);

    const bestBuyLine1 = PurchaseLineMother.bestBuyLine1({
      purchase: purchaseBestBuyInv2,
      book: bookRomeoAndJuliet,
    });
    this.addFixture(Ref.PurchaseLineBestBuyLine1, bestBuyLine1);
  }
}
