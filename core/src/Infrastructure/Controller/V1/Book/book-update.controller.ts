import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BookUpdate } from '@/Application/Book/Updater/book-update';
import {
  BookUpdateInput,
  BookUpdatePayload,
} from '@/Application/Book/Updater/book-update.payload';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';

@Controller('books')
@UseGuards(AuthGuard)
export class BookUpdateController {
  constructor(private updater: BookUpdate) {}

  @Put(':bookId')
  @HttpCode(204)
  async update(
    @Param('bookId') bookId: string,
    @Body() body: Partial<BookUpdateInput>,
  ): Promise<void> {
    try {
      const payload = new BookUpdatePayload(body);
      await this.updater.dispatch(bookId, payload);
    } catch (e) {
      if (e instanceof BookNotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError || e instanceof NotFoundError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
