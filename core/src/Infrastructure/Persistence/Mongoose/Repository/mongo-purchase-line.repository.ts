import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Collection } from '@/Domain/Identity/collection';
import { Purchase } from '@/Domain/Purchase/purchase';
import {
  PurchaseLine,
  PurchaseLineCollection,
} from '@/Domain/Purchase/purchase-line';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

interface PurchaseLineObject {
  purchase: Purchase;
}

export class MongoPurchaseLineRepository
  extends MongoRepository<PurchaseLine>
  implements PurchaseLineRepository
{
  constructor(
    @InjectModel('PurchaseLine') purchaseLineModel: Model<PurchaseLine>,
  ) {
    super(purchaseLineModel);
  }

  async obtainByPurchase(purchaseId: string): Promise<PurchaseLineCollection> {
    const items = await this.findBy({ purchase: purchaseId });
    return new Collection<PurchaseLine>(items);
  }

  async obtainByBook(
    bookId: string,
    limit?: number,
  ): Promise<PurchaseLineCollection> {
    const items = await this.findBy({ 'book.id': bookId }, { limit });
    return new Collection<PurchaseLine>(items);
  }

  protected override prime(entity: PurchaseLine): object {
    const { purchase, ...rest } = super.prime(entity) as PurchaseLineObject;

    return {
      ...rest,
      purchase: purchase ? purchase.getId() : null,
    };
  }

  protected make(): PurchaseLine {
    return new PurchaseLine();
  }
}
