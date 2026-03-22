import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BorrowList } from '@/Application/Borrow/List/borrow-list';
import { type BorrowQueryPayload } from '@/Application/Borrow/List/borrow-query.payload';
import { ListView } from '@/Presentation/Identity/list-view';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { BorrowListView } from '@/Presentation/V1/Borrow/borrow-list.view';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('borrows')
@UseGuards(AuthGuard)
export class BorrowListController {
  constructor(private lister: BorrowList) {}

  @Get()
  async getList(@Query() payload: BorrowQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, BorrowListView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
