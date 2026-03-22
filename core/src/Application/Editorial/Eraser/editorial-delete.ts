import { Inject } from '@nestjs/common';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { Editorial } from '@/Domain/Editorial/editorial';
import { BookRepository } from '@/Domain/Book/book.repository';
import { EditorialBookAssociatedError } from '@/Application/Editorial/Eraser/editorial-book-associated.error';

export class EditorialDelete {
  constructor(
    @Inject(EditorialRepository) private repoEditorial: EditorialRepository,
    @Inject(BookRepository) private repoBook: BookRepository,
  ) {}

  async dispatch(editorialId: string): Promise<void> {
    const editorial = await this.repoEditorial.obtainById(editorialId);
    if (null === editorial) {
      throw new EditorialNotFoundError();
    }

    await this.searchBooksRelated(editorial);

    await this.repoEditorial.remove(editorial.getId());
  }

  private async searchBooksRelated(editorial: Editorial): Promise<void> {
    const books = await this.repoBook.obtainByEditorial(editorial.getId(), 1);
    if (!books.isEmpty()) {
      throw new EditorialBookAssociatedError();
    }
  }
}
