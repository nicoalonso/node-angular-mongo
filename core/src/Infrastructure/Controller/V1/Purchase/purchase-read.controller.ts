import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { PurchaseRead } from '@/Application/Purchase/Reader/purchase-read';
import { PurchaseReadView } from '@/Presentation/V1/Purchase/purchase-read.view';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('purchases')
@UseGuards(AuthGuard)
export class PurchaseReadController {
  constructor(private reader: PurchaseRead) {}

  @Get(':purchaseId')
  async read(
    @Param('purchaseId') purchaseId: string,
  ): Promise<PurchaseReadView> {
    try {
      const purchase = await this.reader.dispatch(purchaseId);

      return new PurchaseReadView(purchase);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
