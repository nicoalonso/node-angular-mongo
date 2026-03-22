import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Collection } from '@/Domain/Identity/collection';
import { Borrow } from '@/Domain/Borrow/borrow';
import { BorrowLine, BorrowLineCollection } from '@/Domain/Borrow/borrow-line';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';

interface BorrowLineObject {
  borrow: Borrow;
}

export class MongoBorrowLineRepository
  extends MongoRepository<BorrowLine>
  implements BorrowLineRepository
{
  constructor(@InjectModel('BorrowLine') borrowLineModel: Model<BorrowLine>) {
    super(borrowLineModel);
  }

  async obtainByBorrow(borrowId: string): Promise<BorrowLineCollection> {
    const items = await this.findBy({ borrow: borrowId });
    return new Collection<BorrowLine>(items);
  }

  async obtainByBook(
    bookId: string,
    limit?: number,
  ): Promise<BorrowLineCollection> {
    const items = await this.findBy({ 'book.id': bookId }, { limit });
    return new Collection<BorrowLine>(items);
  }

  async obtainActiveByBook(bookId: string): Promise<BorrowLineCollection> {
    const items = await this.findBy({ 'book.id': bookId, returned: false });
    return new Collection<BorrowLine>(items);
  }

  protected override prime(entity: BorrowLine): object {
    const { borrow, ...rest } = super.prime(entity) as BorrowLineObject;

    return {
      ...rest,
      borrow: borrow ? borrow.getId() : null,
    };
  }

  protected make(): BorrowLine {
    return new BorrowLine();
  }
}
