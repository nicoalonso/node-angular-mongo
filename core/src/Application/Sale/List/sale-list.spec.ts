import { ListQuery } from '@/Domain/Identity/List/list-query';
import { SaleRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { SaleList } from '@/Application/Sale/List/sale-list';

describe('SaleList', () => {
  let repoSale: SaleRepositoryStub;
  let lister: SaleList;

  beforeEach(() => {
    repoSale = new SaleRepositoryStub();
    lister = new SaleList(repoSale);
  });

  it('should run when list', async () => {
    repoSale.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
