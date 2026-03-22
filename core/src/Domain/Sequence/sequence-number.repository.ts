import { SequenceType } from '@/Domain/Sequence/sequence-type';
import { SequenceNumber } from '@/Domain/Sequence/sequence-number';

export interface SequenceNumberRepository {
  obtainByType(type: SequenceType): Promise<SequenceNumber>;
  nextNumber(type: SequenceType): Promise<SequenceNumber>;
}

// istanbul ignore file
export const SequenceNumberRepository = Symbol('SequenceNumberRepository');
