import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Purchase, PurchaseCollection } from '@/Domain/Purchase/purchase';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';
import { Collection } from '@/Domain/Identity/collection';

export class MongoPurchaseRepository
  extends MongoRepository<Purchase>
  implements PurchaseRepository
{
  constructor(@InjectModel('Purchase') purchaseModel: Model<Purchase>) {
    super(purchaseModel);
  }

  obtainByProviderAndNumber(
    providerId: string,
    invoiceNumber: string,
  ): Promise<Purchase | null> {
    return this.findOneBy({
      'provider.id': providerId,
      'invoice.number': invoiceNumber,
    });
  }

  async obtainByProvider(
    providerId: string,
    limit?: number,
  ): Promise<PurchaseCollection> {
    const items = await this.findBy({ 'provider.id': providerId }, { limit });
    return new Collection<Purchase>(items);
  }

  protected make(): Purchase {
    return new Purchase();
  }
}
