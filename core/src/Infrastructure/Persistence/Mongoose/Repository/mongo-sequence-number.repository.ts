import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SequenceNumber } from '@/Domain/Sequence/sequence-number';
import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';
import { SequenceType } from '@/Domain/Sequence/sequence-type';

export class MongoSequenceNumberRepository
  extends MongoRepository<SequenceNumber>
  implements SequenceNumberRepository
{
  constructor(
    @InjectModel('SequenceNumber') sequenceNumberModel: Model<SequenceNumber>,
  ) {
    super(sequenceNumberModel);
  }

  async obtainByType(type: SequenceType): Promise<SequenceNumber> {
    let number = await this.findOneBy({ type });
    if (null == number) {
      number = SequenceNumber.create(type);
    } else {
      number.next();
    }

    return number;
  }

  async nextNumber(type: SequenceType): Promise<SequenceNumber> {
    let number = await this.findOneBy({ type });
    if (null == number) {
      number = SequenceNumber.create(type);
    } else {
      number.next();
    }

    await this.save(number);
    return number;
  }

  protected make(): SequenceNumber {
    return new SequenceNumber();
  }
}
