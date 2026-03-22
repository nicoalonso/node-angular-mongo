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
import { ProviderUpdate } from '@/Application/Provider/Updater/provider-update';
import {
  ProviderUpdateInput,
  ProviderUpdatePayload,
} from '@/Application/Provider/Updater/provider-update.payload';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('providers')
@UseGuards(AuthGuard)
export class ProviderUpdateController {
  constructor(private updater: ProviderUpdate) {}

  @Put(':providerId')
  @HttpCode(204)
  async update(
    @Param('providerId') providerId: string,
    @Body() body: Partial<ProviderUpdateInput>,
  ): Promise<void> {
    try {
      const payload = new ProviderUpdatePayload(body);
      await this.updater.dispatch(providerId, payload);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
