import {
  BadRequestException,
  Controller,
  Delete,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BookDelete } from '@/Application/Book/Eraser/book-delete';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('books')
@UseGuards(AuthGuard)
export class BookDeleteController {
  constructor(private eraser: BookDelete) {}

  @Delete(':bookId')
  @HttpCode(204)
  async delete(@Param('bookId') bookId: string): Promise<void> {
    try {
      await this.eraser.dispatch(bookId);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
