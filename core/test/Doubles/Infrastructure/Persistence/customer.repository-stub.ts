import { EntityRepositoryStub } from './entity.repository-stub';
import { Customer } from '@/Domain/Customer/customer';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { CustomerMother } from '../../../Fixtures/Mothers/customer.mother';
import { Ref } from '../../../Fixtures/ref';

export class CustomerRepositoryStub
  extends EntityRepositoryStub<Customer>
  implements CustomerRepository
{
  constructor() {
    super();
  }

  obtainByName(name: string, surname: string): Promise<Customer | null> {
    this.queryFilter = `${name} ${surname}`;
    return Promise.resolve(this.read);
  }

  obtainByNumber(number: string): Promise<Customer | null> {
    this.queryFilter = number;
    return Promise.resolve(this.read);
  }

  protected makeFixtures(): void {
    const johnDoe = CustomerMother.johnDoe();
    this.addFixture(Ref.CustomerJohnDoe, johnDoe);
  }
}
