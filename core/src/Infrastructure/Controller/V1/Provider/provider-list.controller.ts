import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProviderList } from '@/Application/Provider/List/provider-list';
import { type ProviderQueryPayload } from '@/Application/Provider/List/provider-query.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ListView } from '@/Presentation/Identity/list-view';
import { ProviderReadView } from '@/Presentation/V1/Provider/provider-read.view';

@Controller('providers')
@UseGuards(AuthGuard)
export class ProviderListController {
  constructor(private lister: ProviderList) {}

  @Get()
  async getList(@Query() payload: ProviderQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, ProviderReadView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
