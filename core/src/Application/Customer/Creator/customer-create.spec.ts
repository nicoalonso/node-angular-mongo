import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  CustomerCreateInput,
  CustomerCreatePayload,
} from '@/Application/Customer/Creator/customer-create.payload';
import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerCreate } from '@/Application/Customer/Creator/customer-create';
import { SequenceNumberRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { Ref } from '../../../../test/Fixtures/ref';
import { CustomerAlreadyExistsError } from '@/Domain/Customer/Exception/customer-already-exists.error';

describe('CustomerCreate', () => {
  let loader: FixturePayload<CustomerCreateInput>;
  let repoCustomer: CustomerRepositoryStub;
  let creator: CustomerCreate;
  let payload: CustomerCreatePayload;

  beforeEach(() => {
    loader = new FixturePayload<CustomerCreateInput>();
    repoCustomer = new CustomerRepositoryStub();
    const repoSequence = new SequenceNumberRepositoryStub();
    const repoUser = new UserRepositoryStub();
    creator = new CustomerCreate(repoCustomer, repoSequence, repoUser);

    const data = loader.load('customer-create');
    payload = new CustomerCreatePayload(data);
  });

  it('should fail when already exists', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    const promise = creator.dispatch(payload);

    await expect(promise).rejects.toThrow(CustomerAlreadyExistsError);
  });

  it('should run when create', async () => {
    const customer = await creator.dispatch(payload);

    expect(customer.getName()).toBe(payload.getName());
    expect(customer.getMembership().getNumber()).toBe('SN00002');
    expect(repoCustomer.stored).not.toBeNull();
  });
});
