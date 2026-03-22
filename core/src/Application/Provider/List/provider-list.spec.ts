import { ListQuery } from '@/Domain/Identity/List/list-query';
import { ProviderList } from '@/Application/Provider/List/provider-list';
import { ProviderRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/provider.repository-stub';

describe('ProviderList', () => {
  let repoProvider: ProviderRepositoryStub;
  let lister: ProviderList;

  beforeEach(() => {
    repoProvider = new ProviderRepositoryStub();
    lister = new ProviderList(repoProvider);
  });

  it('should run when list', async () => {
    repoProvider.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
