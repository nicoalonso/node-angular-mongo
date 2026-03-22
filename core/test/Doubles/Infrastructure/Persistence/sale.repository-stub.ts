import { EntityRepositoryStub } from './entity.repository-stub';
import { Sale, SaleCollection } from '@/Domain/Sale/sale';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { CustomerRepositoryStub } from './customer.repository-stub';
import { Ref } from '../../../Fixtures/ref';
import { SaleMother } from '../../../Fixtures/Mothers/sale.mother';

export class SaleRepositoryStub
  extends EntityRepositoryStub<Sale>
  implements SaleRepository
{
  constructor(private repoCustomer?: CustomerRepositoryStub) {
    super();
  }

  obtainByNumber(number: string): Promise<Sale | null> {
    this.queryFilter = number;
    return Promise.resolve(this.read);
  }

  obtainByCustomer(
    customerId: string,
    limit?: number,
  ): Promise<SaleCollection> {
    this.queryFilter = `${customerId}:${limit}`;
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const johnDoe = this.repoCustomer?.get(Ref.CustomerJohnDoe);

    const johnDoeSale1 = SaleMother.johnDoeSale1({ customer: johnDoe });
    this.addFixture(Ref.SaleJohnDoe1, johnDoeSale1);

    const johnDoeSale2 = SaleMother.johnDoeSale2({ customer: johnDoe });
    this.addFixture(Ref.SaleJohnDoe2, johnDoeSale2);
  }
}
