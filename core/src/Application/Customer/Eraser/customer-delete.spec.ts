import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { SaleRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sale.repository-stub';
import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { CustomerDelete } from '@/Application/Customer/Eraser/customer-delete';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';
import { Ref } from '../../../../test/Fixtures/ref';
import { CustomerAssociatedError } from '@/Application/Customer/Eraser/customer-associated.error';

describe('CustomerDelete', () => {
  let repoCustomer: CustomerRepositoryStub;
  let repoSale: SaleRepositoryStub;
  let repoBorrow: BorrowRepositoryStub;
  let eraser: CustomerDelete;

  beforeEach(() => {
    repoCustomer = new CustomerRepositoryStub();
    repoSale = new SaleRepositoryStub();
    repoBorrow = new BorrowRepositoryStub();
    eraser = new CustomerDelete(repoCustomer, repoSale, repoBorrow);
  });

  it('should fail when not found', async () => {
    const promise = eraser.dispatch('non-existing-id');

    await expect(promise).rejects.toThrow(CustomerNotFoundError);
  });

  it('should fail when borrow associated', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);
    repoBorrow.attach(Ref.BorrowJohnDoe);

    const promise = eraser.dispatch('non-existing-id');

    await expect(promise).rejects.toThrow(CustomerAssociatedError);
  });

  it('should fail when sale associated', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);
    repoSale.attach(Ref.SaleJohnDoe1);

    const promise = eraser.dispatch('non-existing-id');

    await expect(promise).rejects.toThrow(CustomerAssociatedError);
  });

  it('should run when removed', async () => {
    repoCustomer.put(Ref.CustomerJohnDoe);

    await eraser.dispatch('non-existing-id');

    expect(repoCustomer.removed).not.toBeNull();
  });
});
