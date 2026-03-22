import { match } from 'ts-pattern';

export enum SequenceType {
  Membership = 'membership',
  Sale = 'sale',
  Borrow = 'borrow',
}

export const toSequenceType = (value: string): SequenceType | null => {
  if (Object.values(SequenceType).includes(value as SequenceType)) {
    return value as SequenceType;
  }

  return null;
};

export const sequenceGetPrefix = (type: SequenceType): string => {
  return match(type)
    .with(SequenceType.Membership, () => 'SN')
    .with(SequenceType.Sale, () => 'F-')
    .with(SequenceType.Borrow, () => 'P-')
    .exhaustive();
};
