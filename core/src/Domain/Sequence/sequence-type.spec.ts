import {
  sequenceGetPrefix,
  SequenceType,
  toSequenceType,
} from '@/Domain/Sequence/sequence-type';

describe('SequenceType', () => {
  it('should run sequence type', () => {
    expect(toSequenceType('membership')).toEqual(SequenceType.Membership);
    expect(toSequenceType('sale')).toEqual(SequenceType.Sale);
    expect(toSequenceType('borrow')).toEqual(SequenceType.Borrow);
    expect(toSequenceType('unknown')).toBeNull();
  });

  it('should run when get prefix', () => {
    expect(sequenceGetPrefix(SequenceType.Membership)).toEqual('SN');
    expect(sequenceGetPrefix(SequenceType.Sale)).toEqual('F-');
    expect(sequenceGetPrefix(SequenceType.Borrow)).toEqual('P-');
  });
});
