import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  CustomerUpdateInput,
  CustomerUpdatePayload,
} from '@/Application/Customer/Updater/customer-update.payload';
import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerUpdate } from '@/Application/Customer/Updater/customer-update';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';

describe('CustomerUpdate', () => {
  let loader: FixturePayload<CustomerUpdateInput>;
  let repoCustomer: CustomerRepositoryStub;
  let updater: CustomerUpdate;
  let payload: CustomerUpdatePayload;

  beforeEach(() => {
    loader = new FixturePayload<CustomerUpdateInput>();
    repoCustomer = new CustomerRepositoryStub();
    const repoUser = new UserRepositoryStub();
    updater = new CustomerUpdate(repoCustomer, repoUser);

    const data = loader.load('customer-update');
    payload = new CustomerUpdatePayload(data);
  });

  it('should fail when not found', async () => {
    const promise = updater.dispatch('non-existing-id', payload);

    await expect(promise).rejects.toThrow(CustomerNotFoundError);
  });

  it('should run when modify', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    const customer = await updater.dispatch('non-existing-id', payload);

    expect(customer.getName()).toBe('John');
    expect(repoCustomer.stored).not.toBeNull();
  });
});
