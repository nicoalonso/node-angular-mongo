import { ListQuery } from '@/Domain/Identity/List/list-query';
import { BookList } from '@/Application/Book/List/book-list';
import { BookRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/book.repository-stub';

describe('BookList', () => {
  let repoBook: BookRepositoryStub;
  let lister: BookList;

  beforeEach(() => {
    repoBook = new BookRepositoryStub();
    lister = new BookList(repoBook);
  });

  it('should run when list', async () => {
    repoBook.attachAll();

    const query = new ListQuery();
    const list = await lister.dispatch(query);

    expect(list.getItems().isEmpty()).toBeFalsy();
  });
});
