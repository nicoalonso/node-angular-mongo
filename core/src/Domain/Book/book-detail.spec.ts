import { BookDetail } from '@/Domain/Book/book-detail';
import { InvalidIsbnError } from '@/Domain/Book/Exception/invalid-isbn.error';
import { InvalidPublishedDateError } from '@/Domain/Book/Exception/invalid-published-date.error';

describe('BookDetail', () => {
  it('should fail when invalid ISBN', () => {
    expect(() => {
      BookDetail.create('2', '', 'English', new Date(), 100);
    }).toThrow(InvalidIsbnError);
  });

  it('should fail when invalid Date', () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);

    expect(() => {
      BookDetail.create('001', '978-1234567890', 'English', date, 100);
    }).toThrow(InvalidPublishedDateError);
  });

  it('should create', () => {
    const detail = BookDetail.create(
      '001',
      '978-1234567890',
      'English',
      new Date('2020-01-01'),
      100,
    );

    expect(detail.getEdition()).toBe('001');
    expect(detail.getIsbn()).toBe('978-1234567890');
    expect(detail.getLanguage()).toBe('English');
    expect(detail.getPublishedAt()).toEqual(new Date('2020-01-01'));
    expect(detail.getPages()).toBe(100);
  });
});
