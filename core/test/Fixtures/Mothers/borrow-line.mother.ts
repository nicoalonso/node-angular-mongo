import { BaseMother } from './Base/base-mother';
import { BorrowMother } from './borrow.mother';
import { BookMother } from './book.mother';
import { BorrowLine } from '@/Domain/Borrow/borrow-line';

interface BorrowLineValues {
  borrow: ReturnType<typeof BorrowMother.johnDoe>;
  book: ReturnType<typeof BookMother.romeoAndJuliet>;
}

const ROMEO_AND_JULIET = {
  borrow: BorrowMother.johnDoe,
  book: BookMother.romeoAndJuliet,
};

const DON_QUIJOTE = {
  borrow: BorrowMother.johnDoe,
  book: BookMother.donQuijote,
};

type BorrowLineFixture = typeof ROMEO_AND_JULIET;

export class BorrowLineMother extends BaseMother {
  static romeoAndJuliet(
    this: void,
    overrides?: Partial<BorrowLineValues>,
  ): BorrowLine {
    return BorrowLineMother.create(ROMEO_AND_JULIET, overrides);
  }

  static donQuijote(
    this: void,
    overrides?: Partial<BorrowLineValues>,
  ): BorrowLine {
    return BorrowLineMother.create(DON_QUIJOTE, overrides);
  }

  protected static create(
    values: BorrowLineFixture,
    overrides?: Partial<BorrowLineValues>,
  ) {
    const fields: BorrowLineValues = BorrowLineMother.merge(values, overrides);

    return BorrowLine.create(fields.borrow, fields.book);
  }
}
