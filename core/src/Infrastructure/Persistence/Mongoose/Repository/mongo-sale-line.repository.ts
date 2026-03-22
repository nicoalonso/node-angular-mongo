import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collection } from '@/Domain/Identity/collection';
import { Sale } from '@/Domain/Sale/sale';
import { SaleLine, SaleLineCollection } from '@/Domain/Sale/sale-line';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

interface SaleLineObject {
  sale: Sale;
}

export class MongoSaleLineRepository
  extends MongoRepository<SaleLine>
  implements SaleLineRepository
{
  constructor(@InjectModel('SaleLine') saleLineModel: Model<SaleLine>) {
    super(saleLineModel);
  }

  async obtainBySale(saleId: string): Promise<SaleLineCollection> {
    const items = await this.findBy({ sale: saleId });
    return new Collection<SaleLine>(items);
  }

  async obtainByBook(
    bookId: string,
    limit?: number,
  ): Promise<SaleLineCollection> {
    const items = await this.findBy({ 'book.id': bookId }, { limit });
    return new Collection<SaleLine>(items);
  }

  protected override prime(entity: SaleLine): object {
    const { sale, ...rest } = super.prime(entity) as SaleLineObject;

    return {
      ...rest,
      sale: sale ? sale.getId() : null,
    };
  }

  protected make(): SaleLine {
    return new SaleLine();
  }
}
