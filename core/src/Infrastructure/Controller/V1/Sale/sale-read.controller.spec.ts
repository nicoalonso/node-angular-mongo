import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { SaleRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { SaleLineRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale-line.repository-stub';
import { SaleRead } from '@/Application/Sale/Reader/sale-read';
import { SaleReadController } from '@/Infrastructure/Controller/V1/Sale/sale-read.controller';
import { SaleReadViewData } from '@/Presentation/V1/Sale/sale-read.view';

describe('SaleReadController', () => {
  let repoSale: SaleRepositoryStub;
  let repoSaleLine: SaleLineRepositoryStub;
  let controller: SaleReadController;

  beforeEach(() => {
    repoSale = new SaleRepositoryStub();
    repoSaleLine = new SaleLineRepositoryStub(repoSale);
    const reader = new SaleRead(repoSale, repoSaleLine);
    controller = new SaleReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.read('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoSale.error('Database error');

    const promise = controller.read('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const sale = repoSale.put(Ref.SaleJohnDoe2);
    repoSaleLine.attach(Ref.SaleLineJohnDoe1Line1);

    const view = await controller.read('sale-id-1');

    expect((view.data as SaleReadViewData).number).toEqual(sale?.getNumber());
  });
});
