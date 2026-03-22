import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { SaleList } from '@/Application/Sale/List/sale-list';
import { type SaleQueryPayload } from '@/Application/Sale/List/sale-query.payload';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ListView } from '@/Presentation/Identity/list-view';
import { SaleListView } from '@/Presentation/V1/Sale/sale-list.view';

@Controller('sales')
@UseGuards(AuthGuard)
export class SaleListController {
  constructor(private lister: SaleList) {}

  @Get()
  async getList(@Query() payload: SaleQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, SaleListView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
