import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ProviderRead } from '@/Application/Provider/Reader/provider-read';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ProviderReadView } from '@/Presentation/V1/Provider/provider-read.view';

@Controller('providers')
@UseGuards(AuthGuard)
export class ProviderReadController {
  constructor(private reader: ProviderRead) {}

  @Get(':providerId')
  async getProvider(
    @Param('providerId') providerId: string,
  ): Promise<ProviderReadView> {
    try {
      const provider = await this.reader.dispatch(providerId);
      return new ProviderReadView(provider);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
