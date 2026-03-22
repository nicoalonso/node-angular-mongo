import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PurchaseList } from '@/Application/Purchase/List/purchase-list';
import { type PurchaseQueryPayload } from '@/Application/Purchase/List/purchase-query.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ListView } from '@/Presentation/Identity/list-view';
import { PurchaseListView } from '@/Presentation/V1/Purchase/purchase-list.view';

@Controller('purchases')
@UseGuards(AuthGuard)
export class PurchaseListController {
  constructor(private lister: PurchaseList) {}

  @Get()
  async getList(@Query() payload: PurchaseQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, PurchaseListView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
