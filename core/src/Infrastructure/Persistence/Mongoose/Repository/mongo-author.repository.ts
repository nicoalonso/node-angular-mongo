import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { Author } from '@/Domain/Author/author';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

export class MongoAuthorRepository
  extends MongoRepository<Author>
  implements AuthorRepository
{
  constructor(@InjectModel('Author') authorModel: Model<Author>) {
    super(authorModel);
  }

  obtainByName(name: string): Promise<Author | null> {
    return this.findOneBy({ name });
  }

  protected make(): Author {
    return new Author();
  }
}
