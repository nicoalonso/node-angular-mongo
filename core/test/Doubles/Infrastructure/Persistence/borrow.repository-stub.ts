import { EntityRepositoryStub } from './entity.repository-stub';
import { Borrow, BorrowCollection } from '@/Domain/Borrow/borrow';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { CustomerRepositoryStub } from './customer.repository-stub';
import { Ref } from '../../../Fixtures/ref';
import { BorrowMother } from '../../../Fixtures/Mothers/borrow.mother';

export class BorrowRepositoryStub
  extends EntityRepositoryStub<Borrow>
  implements BorrowRepository
{
  constructor(private repoCustomer?: CustomerRepositoryStub) {
    super();
  }

  obtainByNumber(number: string): Promise<Borrow | null> {
    this.queryFilter = number;
    return Promise.resolve(this.read);
  }

  obtainByCustomer(
    customerId: string,
    limit?: number,
  ): Promise<BorrowCollection> {
    this.queryFilter = `${customerId}:${limit}`;
    return Promise.resolve(this.list);
  }

  obtainByOverdue(): Promise<BorrowCollection> {
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const johnDoe = this.repoCustomer?.get(Ref.CustomerJohnDoe);

    const borrowJohnDoe = BorrowMother.johnDoe({ customer: johnDoe });
    this.addFixture(Ref.BorrowJohnDoe, borrowJohnDoe);
  }
}
