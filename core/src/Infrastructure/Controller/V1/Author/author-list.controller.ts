import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { AuthorList } from '@/Application/Author/List/author-list';
import type { AuthorQueryPayload } from '@/Application/Author/List/author-query.payload';
import { ListView } from '@/Presentation/Identity/list-view';
import { AuthorReadView } from '@/Presentation/V1/Author/author-read.view';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';

@Controller('authors')
@UseGuards(AuthGuard)
export class AuthorListController {
  constructor(private lister: AuthorList) {}

  @Get()
  async getList(@Query() payload: AuthorQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);
      return new ListView(result, AuthorReadView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
