import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  BookCreateInput,
  BookCreatePayload,
} from '@/Application/Book/Creator/book-create.payload';

describe('BookCreatePayload', () => {
  it('should run when create', () => {
    const loader = new FixturePayload<BookCreateInput>();
    const data = loader.load('book-create');

    const payload = new BookCreatePayload(data);

    expect(payload.getTitle()).toBe(data.title);
    expect(payload.getDescription()).toBe(data.description);
    expect(payload.getAuthorId()).toBe(data.authorId);
    expect(payload.getEditorialId()).toBe(data.editorialId);

    const detail = payload.getDetail();
    expect(detail.getEdition()).toBe(data.detail.edition);
    expect(detail.getIsbn()).toBe(data.detail.isbn);
    expect(detail.getLanguage()).toBe(data.detail.language);
    expect(detail.getPublishedAt()).toEqual(new Date(data.detail.publishedAt));
    expect(detail.getPages()).toBe(data.detail.pages);

    const sale = payload.getSale();
    expect(sale.isSaleable()).toBe(data.sale.saleable);
    expect(sale.getPrice()).toBe(data.sale.price);
    expect(sale.getDiscount()).toBe(data.sale.discount);
  });
});
