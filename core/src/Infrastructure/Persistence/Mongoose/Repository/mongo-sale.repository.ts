import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collection } from '@/Domain/Identity/collection';
import { Sale, SaleCollection } from '@/Domain/Sale/sale';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

export class MongoSaleRepository
  extends MongoRepository<Sale>
  implements SaleRepository
{
  constructor(@InjectModel('Sale') saleModel: Model<Sale>) {
    super(saleModel);
  }

  obtainByNumber(number: string): Promise<Sale | null> {
    return this.findOneBy({ number });
  }

  async obtainByCustomer(
    customerId: string,
    limit?: number,
  ): Promise<SaleCollection> {
    const items = await this.findBy({ 'customer.id': customerId }, { limit });
    return new Collection<Sale>(items);
  }

  protected make(): Sale {
    return new Sale();
  }
}
