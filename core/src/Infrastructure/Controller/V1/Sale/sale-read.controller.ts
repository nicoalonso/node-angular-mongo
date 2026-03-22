import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { SaleRead } from '@/Application/Sale/Reader/sale-read';
import { SaleReadView } from '@/Presentation/V1/Sale/sale-read.view';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('sales')
@UseGuards(AuthGuard)
export class SaleReadController {
  constructor(private reader: SaleRead) {}

  @Get(':saleId')
  async read(@Param('saleId') saleId: string): Promise<SaleReadView> {
    try {
      const sale = await this.reader.dispatch(saleId);

      return new SaleReadView(sale);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
