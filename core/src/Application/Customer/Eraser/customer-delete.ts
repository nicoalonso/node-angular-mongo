import { Inject } from '@nestjs/common';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { CustomerAssociatedError } from '@/Application/Customer/Eraser/customer-associated.error';

export class CustomerDelete {
  constructor(
    @Inject(CustomerRepository) private repoCustomer: CustomerRepository,
    @Inject(SaleRepository) private repoSale: SaleRepository,
    @Inject(BorrowRepository) private repoBorrow: BorrowRepository,
  ) {}

  async dispatch(customerId: string): Promise<void> {
    const customer = await this.repoCustomer.obtainById(customerId);
    if (null === customer) {
      throw new CustomerNotFoundError();
    }

    await this.checkAssociated(customerId);

    await this.repoCustomer.remove(customer.getId());
  }

  private async checkAssociated(customerId: string): Promise<void> {
    const borrows = await this.repoBorrow.obtainByCustomer(customerId, 1);
    if (!borrows.isEmpty()) {
      throw new CustomerAssociatedError(
        'The customer is associated with one or more borrows.',
      );
    }

    const sales = await this.repoSale.obtainByCustomer(customerId, 1);
    if (!sales.isEmpty()) {
      throw new CustomerAssociatedError(
        'The customer is associated with one or more sales.',
      );
    }
  }
}
