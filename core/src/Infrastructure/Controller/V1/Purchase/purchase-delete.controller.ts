import {
  BadRequestException,
  Controller,
  Delete,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { PurchaseDelete } from '@/Application/Purchase/Eraser/purchase-delete';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('purchases')
@UseGuards(AuthGuard)
export class PurchaseDeleteController {
  constructor(private eraser: PurchaseDelete) {}

  @Delete(':purchaseId')
  @HttpCode(204)
  async delete(@Param('purchaseId') purchaseId: string): Promise<void> {
    try {
      await this.eraser.dispatch(purchaseId);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError) {
        // istanbul ignore next
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
