import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { EditorialList } from '@/Application/Editorial/List/editorial-list';
import { type EditorialQueryPayload } from '@/Application/Editorial/List/editorial-query.payload';
import { ListView } from '@/Presentation/Identity/list-view';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { EditorialReadView } from '@/Presentation/V1/Editorial/editorial-read.view';

@Controller('editorials')
@UseGuards(AuthGuard)
export class EditorialListController {
  constructor(private lister: EditorialList) {}

  @Get()
  async getList(@Query() payload: EditorialQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, EditorialReadView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
