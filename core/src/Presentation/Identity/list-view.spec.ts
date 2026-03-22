import { BookMother } from '../../../test/Fixtures/Mothers/book.mother';
import { Collection } from '@/Domain/Identity/collection';
import { Book } from '@/Domain/Book/book';
import { Pagination } from '@/Domain/Identity/List/pagination';
import { ListResult } from '@/Domain/Identity/List/list-result';
import { ListView } from '@/Presentation/Identity/list-view';
import { BookListView } from '@/Presentation/V1/Book/book-list.view';

describe('ListView', () => {
  it('should run when create', () => {
    const book = BookMother.romeoAndJuliet();
    const col = new Collection<Book>([book]);
    const pagination = new Pagination(col.count(), 1, 10);
    const result = new ListResult(col, pagination);

    const view = new ListView(result, BookListView.serialize);

    expect(view.getItems().length).toBe(1);
    expect(view.getPagination().totalPages).toEqual(1);
  });
});
