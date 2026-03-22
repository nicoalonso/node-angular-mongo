import { ListQuery } from '@/Domain/Identity/List/list-query';
import { EditorialList } from '@/Application/Editorial/List/editorial-list';
import { EditorialRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/editorial.repository-stub';

describe('EditorialList', () => {
  let repoEditorial: EditorialRepositoryStub;
  let lister: EditorialList;

  beforeEach(() => {
    repoEditorial = new EditorialRepositoryStub();
    lister = new EditorialList(repoEditorial);
  });

  it('should run when list', async () => {
    repoEditorial.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
