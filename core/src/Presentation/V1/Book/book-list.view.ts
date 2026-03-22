import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';
import { Book } from '@/Domain/Book/book';

export interface BookListViewData extends EntityViewData {
  title: string;
  author: {
    id: string;
    name: string;
  };
  editorial: {
    id: string;
    name: string;
  };
  detail: {
    edition: string;
    isbn: string;
    language: string;
    publishedAt: string;
    pages: number;
  };
  sale: {
    saleable: boolean;
    price: number;
    discount: number;
  };
  stock: number;
}

export class BookListView extends Result<BookListViewData> {
  static serialize(this: void, data: Book): BookListViewData {
    return {
      id: data.getId(),
      title: data.getTitle(),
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
