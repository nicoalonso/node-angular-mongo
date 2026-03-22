import { FixturePayload } from '../../../../../test/Fixtures/fixture-payload';
import { CustomerCreateInput } from '@/Application/Customer/Creator/customer-create.payload';
import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerCreate } from '@/Application/Customer/Creator/customer-create';
import { SequenceNumberRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { CustomerCreateController } from '@/Infrastructure/Controller/V1/Customer/customer-create.controller';
import { Ref } from '../../../../../test/Fixtures/ref';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { CustomerViewData } from '@/Presentation/V1/Customer/customer-read.view';

describe('CustomerCreateController', () => {
  let loader: FixturePayload<CustomerCreateInput>;
  let repoCustomer: CustomerRepositoryStub;
  let controller: CustomerCreateController;
  let payload: CustomerCreateInput;

  beforeEach(() => {
    loader = new FixturePayload<CustomerCreateInput>();
    repoCustomer = new CustomerRepositoryStub();
    const repoSequence = new SequenceNumberRepositoryStub();
    const repoUser = new UserRepositoryStub();
    const creator = new CustomerCreate(repoCustomer, repoSequence, repoUser);
    controller = new CustomerCreateController(creator);

    payload = loader.load('customer-create');
  });

  it('should fail when already exists', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when server error', async () => {
    repoCustomer.error('any error');

    const promise = controller.create(payload);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when create', async () => {
    const view = await controller.create(payload);

    expect((view.data as CustomerViewData).membership.number).toBe('SN00002');
    expect(repoCustomer.stored).not.toBeNull();
  });
});
