import { BaseMother } from './Base/base-mother';
import { CustomerMother } from './customer.mother';
import { Borrow } from '@/Domain/Borrow/borrow';

interface BorrowValues {
  customer: ReturnType<typeof CustomerMother.johnDoe>;
  number: string;
  totalBooks: number;
  createdBy: string;
}

const JOHN_DOE = {
  customer: CustomerMother.johnDoe,
  number: 'P-00022',
  totalBooks: 3,
  createdBy: 'test',
};

type BorrowFixture = typeof JOHN_DOE;

export class BorrowMother extends BaseMother {
  static johnDoe(this: void, overrides?: Partial<BorrowValues>): Borrow {
    return BorrowMother.create(JOHN_DOE, overrides);
  }

  protected static create(
    values: BorrowFixture,
    overrides?: Partial<BorrowValues>,
  ): Borrow {
    const fields: BorrowValues = BorrowMother.merge(values, overrides);

    return Borrow.create(
      fields.customer,
      fields.number,
      fields.totalBooks,
      fields.createdBy,
    );
  }
}
