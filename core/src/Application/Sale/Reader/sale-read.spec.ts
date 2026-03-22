import { Ref } from '../../../../test/Fixtures/ref';
import { SaleRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { SaleRead } from '@/Application/Sale/Reader/sale-read';
import { SaleNotFoundError } from '@/Domain/Sale/Exception/sale-not-found.error';
import { SaleLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';

describe('SaleRead', () => {
  let repoSale: SaleRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let reader: SaleRead;

  beforeEach(() => {
    repoSale = new SaleRepositoryStub();
    repoSaleLine = new SaleLineRepositoryStub(repoSale);
    reader = new SaleRead(repoSale, repoSaleLine);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(SaleNotFoundError);
  });

  it('should run', async () => {
    const sale = repoSale.put(Ref.SaleJohnDoe1);
    repoSaleLine.attach(Ref.SaleLineJohnDoe1Line1);

    const item = await reader.dispatch('sale-id-1');

    expect(item).toEqual(sale);
  });
});
