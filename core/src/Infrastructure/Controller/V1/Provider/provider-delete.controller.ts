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
import { ProviderDelete } from '@/Application/Provider/Eraser/provider-delete';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('providers')
@UseGuards(AuthGuard)
export class ProviderDeleteController {
  constructor(private eraser: ProviderDelete) {}

  @Delete(':providerId')
  @HttpCode(204)
  async delete(@Param('providerId') providerId: string): Promise<void> {
    try {
      await this.eraser.dispatch(providerId);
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
