import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CustomerList } from '@/Application/Customer/List/customer-list';
import { type CustomerQueryPayload } from '@/Application/Customer/List/customer-query.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { ListQuery } from '@/Domain/Identity/List/list-query';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ListView } from '@/Presentation/Identity/list-view';
import { CustomerReadView } from '@/Presentation/V1/Customer/customer-read.view';

@Controller('customers')
@UseGuards(AuthGuard)
export class CustomerListController {
  constructor(private lister: CustomerList) {}

  @Get()
  async getList(@Query() payload: CustomerQueryPayload): Promise<ListView> {
    try {
      const query = ListQuery.parse(payload);
      const result = await this.lister.dispatch(query);

      return new ListView(result, CustomerReadView.serialize);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
