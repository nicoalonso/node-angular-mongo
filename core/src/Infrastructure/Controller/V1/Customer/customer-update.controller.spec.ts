import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { CustomerUpdateInput } from '@/Application/Customer/Updater/customer-update.payload';
import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerUpdate } from '@/Application/Customer/Updater/customer-update';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { CustomerUpdateController } from '@/Infrastructure/Controller/V1/Customer/customer-update.controller';
import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Ref } from '../../../../../test/Fixtures/ref';

describe('CustomerUpdateController', () => {
  let loader: FixturePayload<CustomerUpdateInput>;
  let repoCustomer: CustomerRepositoryStub;
  let controller: CustomerUpdateController;
  let payload: CustomerUpdateInput;

  beforeEach(() => {
    loader = new FixturePayload<CustomerUpdateInput>();
    repoCustomer = new CustomerRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const updater = new CustomerUpdate(repoCustomer, repoUser);
    controller = new CustomerUpdateController(updater);

    payload = loader.load('customer-update');
  });

  it('should fail when not found', async () => {
    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(NotFoundException);
  });

  it('should fail when bad request', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    payload = loader.override({ name: '' }).load('customer-update');

    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when bad request', async () => {
    repoCustomer.error('server error');

    const promise = controller.update('non-existing-id', payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when updated', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    await controller.update('non-existing-id', payload);

    expect(repoCustomer.stored).not.toBeNull();
  });
});
