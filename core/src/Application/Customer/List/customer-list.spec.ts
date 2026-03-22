import { ListQuery } from '@/Domain/Identity/List/list-query';
import { CustomerList } from '@/Application/Customer/List/customer-list';
import { CustomerRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';

describe('CustomerList', () => {
  let repoBook: CustomerRepositoryStub;
  let lister: CustomerList;

  beforeEach(() => {
    repoBook = new CustomerRepositoryStub();
    lister = new CustomerList(repoBook);
  });

  it('should run when list', async () => {
    repoBook.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
