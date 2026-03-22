import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { SaleRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { BorrowRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { CustomerDelete } from '@/Application/Customer/Eraser/customer-delete';
import { CustomerDeleteController } from '@/Infrastructure/Controller/V1/Customer/customer-delete.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('CustomerDeleteController', () => {
  let repoCustomer: CustomerRepositoryStub;
  let repoBorrow: BorrowRepositoryStub;
  let controller: CustomerDeleteController;

  beforeEach(() => {
    repoCustomer = new CustomerRepositoryStub();
    const repoSale = new SaleRepositoryStub(repoCustomer);
    repoBorrow = new BorrowRepositoryStub(repoCustomer);
    const eraser = new CustomerDelete(repoCustomer, repoSale, repoBorrow);
    controller = new CustomerDeleteController(eraser);
  });

  it('should fail when not found', async () => {
    const promise = controller.delete('non-existing-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);
    repoBorrow.attach(Ref.BorrowJohnDoe);

    const promise = controller.delete('2135654');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoCustomer.error('server error');

    const promise = controller.delete('2135654');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when removed', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    await controller.delete('2135654');

    expect(repoCustomer.removed).not.toBeNull();
  });
});
