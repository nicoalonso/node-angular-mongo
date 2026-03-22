import { ListQuery } from '@/Domain/Identity/List/list-query';
import { BorrowList } from '@/Application/Borrow/List/borrow-list';
import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';

describe('BorrowList', () => {
  let repoBorrow: BorrowRepositoryStub;
  let lister: BorrowList;

  beforeEach(() => {
    repoBorrow = new BorrowRepositoryStub();
    lister = new BorrowList(repoBorrow);
  });

  it('should run when list', async () => {
    repoBorrow.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
