import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PurchaseCreate } from '@/Application/Purchase/Creator/purchase-create';
import {
  PurchaseCreateInput,
  PurchaseCreatePayload,
} from '@/Application/Purchase/Creator/purchase-create.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { PurchaseListView } from '@/Presentation/V1/Purchase/purchase-list.view';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('purchases')
@UseGuards(AuthGuard)
export class PurchaseCreateController {
  constructor(private creator: PurchaseCreate) {}

  @Post()
  async create(
    @Body() body: Partial<PurchaseCreateInput>,
  ): Promise<PurchaseListView> {
    try {
      const payload = new PurchaseCreatePayload(body);
      const purchase = await this.creator.dispatch(payload);

      return new PurchaseListView(purchase);
    } catch (e) {
      if (e instanceof BadRequestError || e instanceof NotFoundError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
