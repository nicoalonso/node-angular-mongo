import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { SaleCreate } from '@/Application/Sale/Creator/sale-create';
import {
  SaleCreateInput,
  SaleCreatePayload,
} from '@/Application/Sale/Creator/sale-create.payload';
import { SaleListView } from '@/Presentation/V1/Sale/sale-list.view';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('sales')
@UseGuards(AuthGuard)
export class SaleCreateController {
  constructor(private creator: SaleCreate) {}

  @Post()
  async create(@Body() body: Partial<SaleCreateInput>): Promise<SaleListView> {
    try {
      const payload = new SaleCreatePayload(body);
      const sale = await this.creator.dispatch(payload);

      return new SaleListView(sale);
    } catch (e) {
      if (e instanceof BadRequestError || e instanceof NotFoundError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
