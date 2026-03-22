import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { BookList } from '@/Application/Book/List/book-list';
import { type BookQueryPayload } from '@/Application/Book/List/book-query.payload';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ListView } from '@/Presentation/Identity/list-view';
import { BookListView } from '@/Presentation/V1/Book/book-list.view';

@Controller('books')
@UseGuards(AuthGuard)
export class BookListController {
  constructor(private lister: BookList) {}

  @Get()
  async getList(@Query() payload: BookQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, BookListView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
