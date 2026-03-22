import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BookCreate } from '@/Application/Book/Creator/book-create';
import {
  BookCreateInput,
  BookCreatePayload,
} from '@/Application/Book/Creator/book-create.payload';
import { BookReadView } from '@/Presentation/V1/Book/book-read.view';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('books')
@UseGuards(AuthGuard)
export class BookCreateController {
  constructor(private creator: BookCreate) {}

  @Post()
  async create(@Body() body: Partial<BookCreateInput>): Promise<BookReadView> {
    try {
      const payload = new BookCreatePayload(body);
      const book = await this.creator.dispatch(payload);

      return new BookReadView(book);
    } catch (e) {
      if (e instanceof BadRequestError || e instanceof NotFoundError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
