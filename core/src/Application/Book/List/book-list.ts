import { Inject } from '@nestjs/common';
import { Book } from '@/Domain/Book/book';
import { BookRepository } from '@/Domain/Book/book.repository';
import { EntityList } from '@/Application/Identity/List/entity.list';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';

const bookMapping: FieldMapRecord = {
  title: 'title',
  author: 'author.name',
  editorial: 'editorial.name',
  isbn: 'detail.isbn',
  language: 'detail.language',
  publishedAt: ['detail.publishedAt', FilterType.Range, ValueKind.Date],
  price: ['sale.price', FilterType.Range, ValueKind.Float],
  saleable: ['sale.saleable', FilterType.Match, ValueKind.Boolean],
};

export class BookList extends EntityList<Book> {
  constructor(@Inject(BookRepository) repository: BookRepository) {
    super(repository, bookMapping);
  }
}
