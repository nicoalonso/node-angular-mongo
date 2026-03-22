import { Identity } from '@/Domain/Identity/identity';
import {
  sequenceGetPrefix,
  SequenceType,
} from '@/Domain/Sequence/sequence-type';

export class SequenceNumber extends Identity {
  private type: SequenceType;
  private prefix: string;
  private number: number;

  static create(type: SequenceType): SequenceNumber {
    const sequence = new SequenceNumber();
    sequence.initialize();

    sequence.type = type;
    sequence.prefix = sequenceGetPrefix(type);
    sequence.number = 1;

    return sequence;
  }

  format(): string {
    const formattedNumber = this.number.toString().padStart(5, '0');
    return `${this.prefix}${formattedNumber}`;
  }

  next(): SequenceNumber {
    this.number += 1;
    return this;
  }

  getType(): SequenceType {
    return this.type;
  }

  getPrefix(): string {
    return this.prefix;
  }

  getNumber(): number {
    return this.number;
  }
}
