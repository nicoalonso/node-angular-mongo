import { Inject } from '@nestjs/common';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { Customer } from '@/Domain/Customer/customer';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';

export class CustomerRead {
  constructor(
    @Inject(CustomerRepository) private repoCustomer: CustomerRepository,
  ) {}

  async dispatch(customerId: string): Promise<Customer> {
    const customer = await this.repoCustomer.obtainById(customerId);
    if (null === customer) {
      throw new CustomerNotFoundError();
    }

    return customer;
  }
}
