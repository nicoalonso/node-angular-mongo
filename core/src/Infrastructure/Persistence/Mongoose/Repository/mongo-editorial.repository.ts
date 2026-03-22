import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Editorial } from '@/Domain/Editorial/editorial';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

export class MongoEditorialRepository
  extends MongoRepository<Editorial>
  implements EditorialRepository
{
  constructor(@InjectModel('Editorial') editorialModel: Model<Editorial>) {
    super(editorialModel);
  }

  obtainByName(name: string): Promise<Editorial | null> {
    return this.findOneBy({ name });
  }

  protected make(): Editorial {
    return new Editorial();
  }
}
