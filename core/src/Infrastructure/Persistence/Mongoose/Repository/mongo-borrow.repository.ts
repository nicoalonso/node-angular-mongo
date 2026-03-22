import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collection } from '@/Domain/Identity/collection';
import { Borrow, BorrowCollection } from '@/Domain/Borrow/borrow';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

export class MongoBorrowRepository
  extends MongoRepository<Borrow>
  implements BorrowRepository
{
  constructor(@InjectModel('Borrow') borrowModel: Model<Borrow>) {
    super(borrowModel);
  }

  obtainByNumber(number: string): Promise<Borrow | null> {
    return this.findOneBy({ number });
  }

  async obtainByCustomer(
    customerId: string,
    limit?: number,
  ): Promise<BorrowCollection> {
    const items = await this.findBy({ 'customer.id': customerId }, { limit });
    return new Collection<Borrow>(items);
  }

  async obtainByOverdue(): Promise<BorrowCollection> {
    const query = {
      returned: false,
      dueDate: { $lt: new Date() },
    };

    const items = await this.findBy(query);
    return new Collection<Borrow>(items);
  }

  protected make(): Borrow {
    return new Borrow();
  }
}
