import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Query,
} from '@nestjs/common';
import { BookAvailable } from '@/Application/Book/Available/book-available';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { Result } from '@/Presentation/Identity/result';

interface QueryAvailable {
  isSale?: boolean;
}

@Controller('books')
export class BookAvailableController {
  constructor(private available: BookAvailable) {}

  @Get(':bookId/available')
  async invoke(
    @Param('bookId') bookId: string,
    @Query() query: QueryAvailable,
  ): Promise<Result> {
    try {
      const isSale = query.isSale !== undefined;
      const isAvailable = await this.available.dispatch(bookId, isSale);

      return Result.success({
        available: isAvailable,
      });
    } catch (e) {
      if (e instanceof BookNotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError) {
        // istanbul ignore next
        throw new BadRequestException(e.message);
      } else {
        // istanbul ignore next
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
