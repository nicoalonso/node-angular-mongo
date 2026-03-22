import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { PurchaseUpdate } from '@/Application/Purchase/Updater/purchase-update';
import {
  PurchaseUpdateInput,
  PurchaseUpdatePayload,
} from '@/Application/Purchase/Updater/purchase-update.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { PurchaseNotFoundError } from '@/Domain/Purchase/Exception/purchase-not-found.error';

@Controller('purchases')
@UseGuards(AuthGuard)
export class PurchaseUpdateController {
  constructor(private updater: PurchaseUpdate) {}

  @Put(':purchaseId')
  @HttpCode(204)
  async update(
    @Param('purchaseId') purchaseId: string,
    @Body() body: Partial<PurchaseUpdateInput>,
  ): Promise<void> {
    try {
      const payload = new PurchaseUpdatePayload(body);
      await this.updater.dispatch(purchaseId, payload);
    } catch (e) {
      if (e instanceof PurchaseNotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError || e instanceof NotFoundError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
