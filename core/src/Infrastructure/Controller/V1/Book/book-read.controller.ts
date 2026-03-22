import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BookRead } from '@/Application/Book/Reader/book-read';
import { BookReadView } from '@/Presentation/V1/Book/book-read.view';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';

@Controller('books')
@UseGuards(AuthGuard)
export class BookReadController {
  constructor(private reader: BookRead) {}

  @Get(':bookId')
  async getBook(@Param('bookId') bookId: string): Promise<BookReadView> {
    try {
      const book = await this.reader.dispatch(bookId);

      return new BookReadView(book);
    } catch (e) {
      if (e instanceof BookNotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
