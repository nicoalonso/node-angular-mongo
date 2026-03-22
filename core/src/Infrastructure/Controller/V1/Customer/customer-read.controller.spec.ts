import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';
import { CustomerReadController } from '@/Infrastructure/Controller/V1/Customer/customer-read.controller';
import { CustomerRead } from '@/Application/Customer/Reader/customer-read';
import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerViewData } from '@/Presentation/V1/Customer/customer-read.view';

describe('CustomerReadController', () => {
  let repoCustomer: CustomerRepositoryStub;
  let controller: CustomerReadController;

  beforeEach(() => {
    repoCustomer = new CustomerRepositoryStub();
    const reader = new CustomerRead(repoCustomer);
    controller = new CustomerReadController(reader);
  });

  it('should fail when not exists', async () => {
    const promise = controller.getCustomer('unknown-id');

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when not exists', async () => {
    repoCustomer.error('Database error');

    const promise = controller.getCustomer('unknown-id');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when read', async () => {
    const customer = repoCustomer.put(Ref.CustomerJohnDoe);

    const view = await controller.getCustomer('customer-id-1');

    expect((view.data as CustomerViewData).name).toEqual(customer?.getName());
  });
});
