import { ListQuery } from '@/Domain/Identity/List/list-query';
import { PurchaseRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/purchase.repository-stub';
import { PurchaseList } from '@/Application/Purchase/List/purchase-list';

describe('PurchaseList', () => {
  let repPurchase: PurchaseRepositoryStub;
  let lister: PurchaseList;

  beforeEach(() => {
    repPurchase = new PurchaseRepositoryStub();
    lister = new PurchaseList(repPurchase);
  });

  it('should run when list', async () => {
    repPurchase.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
