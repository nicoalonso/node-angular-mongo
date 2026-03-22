import { SequenceNumber } from '@/Domain/Sequence/sequence-number';
import { SequenceType } from '@/Domain/Sequence/sequence-type';

describe('SequenceNumber', () => {
  it('should run when membership', () => {
    const number = SequenceNumber.create(SequenceType.Membership);

    expect(number.getType()).toBe(SequenceType.Membership);
    expect(number.getPrefix()).toBe('SN');
    expect(number.getNumber()).toBe(1);
    expect(number.format()).toBe('SN00001');
  });

  it('should run when next', () => {
    const number = SequenceNumber.create(SequenceType.Membership);
    number.next();

    expect(number.getType()).toBe(SequenceType.Membership);
    expect(number.getPrefix()).toBe('SN');
    expect(number.getNumber()).toBe(2);
    expect(number.format()).toBe('SN00002');
  });
});
