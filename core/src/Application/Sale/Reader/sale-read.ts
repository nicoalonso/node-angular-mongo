import { Inject } from '@nestjs/common';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { SaleNotFoundError } from '@/Domain/Sale/Exception/sale-not-found.error';
import {
  SaleDecorator,
  SaleDecoratorBuilder,
} from '@/Application/Sale/Reader/sale-decorator';

export class SaleRead {
  constructor(
    @Inject(SaleRepository) private repoSale: SaleRepository,
    @Inject(SaleLineRepository) private repoSaleLine: SaleLineRepository,
  ) {}

  async dispatch(saleId: string): Promise<SaleDecorator> {
    const sale = await this.repoSale.obtainById(saleId);
    if (null === sale) {
      throw new SaleNotFoundError();
    }

    const lines = await this.repoSaleLine.obtainBySale(saleId);

    return SaleDecoratorBuilder.make(sale, lines);
  }
}
