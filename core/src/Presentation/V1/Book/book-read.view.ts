import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { BookListViewData } from '@/Presentation/V1/Book/book-list.view';
import { Book } from '@/Domain/Book/book';

export interface BookViewData extends BookListViewData {
  description: string;
}

export class BookReadView extends Result<BookViewData> {
  constructor(book: Book) {
    super(BookReadView.serialize(book));
  }

  static serialize(this: void, data: Book): BookViewData {
    return {
      id: data.getId(),
      title: data.getTitle(),
      description: data.getDescription(),
      author: {
        id: data.getAuthor().getId(),
        name: data.getAuthor().getName(),
      },
      editorial: {
        id: data.getEditorial().getId(),
        name: data.getEditorial().getName(),
      },
      detail: {
        edition: data.getDetail().getEdition(),
        isbn: data.getDetail().getIsbn(),
        language: data.getDetail().getLanguage(),
        publishedAt: formatShortDate(data.getDetail().getPublishedAt())!,
        pages: data.getDetail().getPages(),
      },
      sale: {
        saleable: data.getSale().isSaleable(),
        price: data.getSale().getPrice(),
        discount: data.getSale().getDiscount(),
      },
      stock: data.getStock(),
      createdBy: data.getCreatedBy(),
      createdAt: formatDate(data.getCreatedAt())!,
      updatedBy: data.getUpdatedBy(),
      updatedAt: formatDate(data.getUpdatedAt()),
    };
  }
}
