import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { SequenceType } from '@/Domain/Sequence/sequence-type';
import { SequenceNumber } from '@/Domain/Sequence/sequence-number';

export class SequenceNumberRepositoryStub implements SequenceNumberRepository {
  public exception: Error | null = null;

  nextNumber(type: SequenceType): Promise<SequenceNumber> {
    this.throwError();

    const sequence = SequenceNumber.create(type);
    sequence.next();
    return Promise.resolve(sequence);
  }

  obtainByType(type: SequenceType): Promise<SequenceNumber> {
    this.throwError();

    const sequence = SequenceNumber.create(type);
    sequence.next();
    return Promise.resolve(sequence);
  }

  error(exception: Error | string): void {
    if (typeof exception === 'string') {
      this.exception = new Error(exception);
    } else {
      this.exception = exception;
    }
  }

  protected throwError(): void {
    if (this.exception) {
      throw this.exception;
    }
  }
}
