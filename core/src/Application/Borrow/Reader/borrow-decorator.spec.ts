import { BorrowDecoratorBuilder } from '@/Application/Borrow/Reader/borrow-decorator';
import { BorrowMother } from '../../../../test/Fixtures/Mothers/borrow.mother';
import { BorrowLineMother } from '../../../../test/Fixtures/Mothers/borrow-line.mother';
import { Collection } from '@/Domain/Identity/collection';
import { BorrowLine } from '@/Domain/Borrow/borrow-line';

describe('BorrowDecorator', () => {
  it('should build a decorator', () => {
    const borrow = BorrowMother.johnDoe();
    const line = BorrowLineMother.romeoAndJuliet();
    const lines = new Collection<BorrowLine>([line]);

    const decorator = BorrowDecoratorBuilder.make(borrow, lines);

    expect(decorator.getNumber()).toEqual(borrow.getNumber());
    expect(decorator.getLines().count()).toBeGreaterThanOrEqual(1);
  });
});
