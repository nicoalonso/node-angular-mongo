import { Ref } from '../../../../test/Fixtures/ref';
import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerRead } from '@/Application/Customer/Reader/customer-read';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';

describe('CustomerRead', () => {
  let repoCustomer: CustomerRepositoryStub;
  let reader: CustomerRead;

  beforeEach(() => {
    repoCustomer = new CustomerRepositoryStub();
    reader = new CustomerRead(repoCustomer);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(CustomerNotFoundError);
  });

  it('should run', async () => {
    const customer = repoCustomer.put(Ref.CustomerJohnDoe);

    const item = await reader.dispatch('customer-id-1');

    expect(item).toEqual(customer);
  });
});
