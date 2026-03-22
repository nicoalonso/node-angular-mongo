import { Inject } from '@nestjs/common';
import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { SequenceNumber } from '@/Domain/Sequence/sequence-number';
import { toSequenceType } from '@/Domain/Sequence/sequence-type';
import { InvalidSequenceTypeError } from '@/Domain/Sequence/Exception/invalid-sequence-type.error';

export class SequenceSimulate {
  constructor(
    @Inject(SequenceNumberRepository)
    private readonly repoSequenceNumber: SequenceNumberRepository,
  ) {}

  async dispatch(type: string): Promise<SequenceNumber> {
    const sequenceType = toSequenceType(type);
    if (null === sequenceType) {
      throw new InvalidSequenceTypeError();
    }

    return await this.repoSequenceNumber.obtainByType(sequenceType);
  }
}
