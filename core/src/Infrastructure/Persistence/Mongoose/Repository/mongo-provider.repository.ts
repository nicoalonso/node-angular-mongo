import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Provider } from '@/Domain/Provider/provider';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

export class MongoProviderRepository
  extends MongoRepository<Provider>
  implements ProviderRepository
{
  constructor(@InjectModel('Provider') providerModel: Model<Provider>) {
    super(providerModel);
  }

  obtainByName(name: string): Promise<Provider | null> {
    return this.findOneBy({ name });
  }

  protected make(): Provider {
    return new Provider();
  }
}
